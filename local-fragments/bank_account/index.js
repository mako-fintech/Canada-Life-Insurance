/**
 * Pre-authorized debit and the bank account holders.
 *
 * fragment_params:
 *
 * @param {String} prefix - party identifier i.e. investor_1 (draft-investor_1 for the advisor-first draft)
 * @param {String} pipeline - pipeline association i.e. Investor 1
 * @param {String} eim_prefix - prefix of eim field keys i.e. investor
 * @param {Boolean} has_eim
 * @param {Boolean} required
 * @param {Boolean} draft - the advisor-first draft copy: other scopes' ids also get draft-
 * @param {Boolean} is_client - the client's role: answers start from the advisor's draft
 * @param {Boolean} is_joint_insured - true for Investor 2 (the second insured): leaves out what only the first insured's pages ask
 * @param {String} party - investor (default), owner, joint_owner, payor, trustee or child_policy_owner: which party's questions compile
 * @param {String} key - which list or block this inclusion is for, where the fragment has several
 */
import { applyDisplayIf } from "fragment-utils/applyDisplayIf/index.js";
import { hasEim } from "fragment-utils/hasEim/index.js";
import { removeShouldCompile } from "fragment-utils/removeShouldCompile/index.js";
import { convertToString } from "fragment-utils/convertToString/index.js";
import bankingInstitutions from "./banking_institutions.js";

// Account number lengths by institution number, as in form-fragments' banking_information_section (Wealth).
// lengths: the allowed lengths; min/max: an allowed range. CIBC transit 30800 falls back to the default.
const ACCOUNT_RULES = [
  { key: "account_bmo", codes: ["001"], min: 7, max: 12, error: "BMO account numbers are 7 to 12 digits" },
  { key: "account_scotiabank", codes: ["002"], lengths: [7, 12], error: "Scotiabank account numbers are 7 or 12 digits" },
  { key: "account_td", codes: ["004"], lengths: [7, 11], error: "TD account numbers are 7 or 11 digits" },
  { key: "account_seven", codes: ["003", "006", "010", "815"], lengths: [7], error: "Account numbers at this institution are 7 digits" },
  { key: "account_hsbc", codes: ["016"], lengths: [9], error: "HSBC account numbers are 9 digits" },
  { key: "account_tangerine", codes: ["614"], lengths: [10], error: "Tangerine account numbers are 10 digits" }
];
const DEFAULT_ACCOUNT_RULE = { key: "account_default", min: 5, max: 12, error: "Account numbers are 5 to 12 digits" };

// Branch lookup data: every Canadian branch by routing number (0 + institution + transit).
const BRANCH_CSV_URL = "https://mako-public.s3.ca-central-1.amazonaws.com/iframe_datasources/AllCanadianBranches.csv";
const BRANCH_APP_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwnQG0ZcZ6dFCf7F2gtiRucFrt_byZ37YkQ9y4CfgYyq7_ZA1jsii55Tdo4RZTKT0cI/exec";

// bank_info_auto iframe: splits "001 - Bank of Montreal" into its number and name.
function bankInfoAuto(inputData) {
  inputData = inputData || {};
  var institution = inputData.institution;
  if (!institution || institution === "Other") {
    return {};
  }
  var parts = institution.split(" - ");
  return { number: parts[0], name: parts.slice(1).join(" - ") };
}

// bank_check iframe: checks the institution, transit and account numbers.
// rule is the key of the account rule that applies; account_ok says whether the account number passes it.
function bankCheck(inputData, metaData) {
  inputData = inputData || {};
  var code = String(inputData.code || "");
  var transit = String(inputData.transit || "");
  var account = String(inputData.account || "");
  var rule = metaData.defaultRule;
  if (!(code === "010" && transit === "30800")) {
    for (var i = 0; i < metaData.rules.length; i++) {
      if (metaData.rules[i].codes.indexOf(code) !== -1) {
        rule = metaData.rules[i];
        break;
      }
    }
  }
  var ok = rule.lengths ? rule.lengths.indexOf(account.length) !== -1 : account.length >= rule.min && account.length <= rule.max;
  return {
    code_ok: /^[0-9]{3}$/.test(code),
    transit_ok: /^[0-9]{5}$/.test(transit),
    rule: rule.key,
    account_ok: !account || ok
  };
}

// branch_search iframe: finds the branch for the institution and transit numbers in the lookup results.
function branchSearch(inputData) {
  inputData = inputData || {};
  var results = (inputData.results || []).filter(function (branch) {
    return branch.transit_number === inputData.transit && branch.institution_number === inputData.institution;
  });
  if (!results.length) {
    return { no_match: "no_match", full: "" };
  }
  var branch = results[0];
  var full = branch.address_line_1 + ", " + branch.city + ", " + branch.province_code + " " + branch.postal_code;
  return { no_match: "", full: full };
}

export default ({ fragment_params, display_if }) => {
  const { prefix, required, has_eim, draft = false, is_client = false, is_joint_insured = false, party = "investor", key = "" } = fragment_params;
  const d = draft ? "draft-" : "";

  // An institution other than "Other" was picked from the list: its name and number fill in and lock.
  const bankAutoInfoCondition = {
    $and: [
      { [`${d}investor_1-bank_institution_list.value`]: { $truthy: true } },
      { [`${d}investor_1-bank_institution_list.value`]: { $ne: "Other" } }
    ]
  };

  // The institution and transit numbers are complete, so the branch can be looked up.
  const branchSearchReady = {
    $and: [{ [`${d}investor_1-bank_check.code_ok`]: true }, { [`${d}investor_1-bank_check.transit_ok`]: true }]
  };

  // A branch was found and the user didn't choose to type it: it fills in and locks.
  const branchFoundCondition = {
    $and: [
      branchSearchReady,
      { [`${d}investor_1-branch_search.no_match`]: "" },
      { [`${d}investor_1-branch_address_manual.yes`]: { $ne: "yes" } }
    ]
  };

  let fields = [
    {
      id: `${draft ? "draft-" : ""}policy-bank_heading`,
      type: "form_paragraph",
      value: "Bank account details for ongoing pre-authorized debit plan and/or an initial one-time EFT payment.",
      style: "background: #D5E8F9; padding: 8px; border-radius: 4px; border-left: 3px solid #2D8DE2; margin-bottom: 12px; display: inline-block; font-weight: bold; font-size: 14px;"
    },
    {
      id: `${draft ? "draft-" : ""}policy-bank_holder_note`,
      type: "form_note",
      value: "The bank account holder must read the section Your payment agreement in the booklet What you need to know about your life insurance application (form 17-8942), and signs to approve the pre-authorized debit plan."
    },
    {
      id: `${draft ? "draft-" : ""}policy-bank_holder`,
      type: "radio_group",
      title: "Who is the bank account holder?",
      options: [
        {
          value: "first_insured",
          label: "The first insured"
        },
        {
          value: "joint_insured",
          label: "The joint insured"
        },
        {
          value: "first_owner",
          label: "The first owner (not an insured)"
        },
        {
          value: "someone_else",
          label: "Someone else"
        }
      ],
      custom_validations: {
        joint_ok: {
          $or: [
            {
              [`${draft ? "draft-" : ""}policy-bank_holder`]: {
                $ne: "joint_insured"
              }
            },
            {
              "context.second_insured": "yes"
            }
          ]
        },
        owner_ok: {
          $or: [
            {
              [`${draft ? "draft-" : ""}policy-bank_holder`]: {
                $ne: "first_owner"
              }
            },
            {
              [`${draft ? "draft-" : ""}policy-owner_signs_as_owner`]: "yes"
            }
          ]
        }
      },
      required: required,
      errors: {
        field_required: "Required",
        joint_ok: "There’s no joint insured on this application",
        owner_ok: "The first owner is an insured; choose them as an insured"
      },
      eim: hasEim("bank_holder", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-bank_holder` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-bank_holder_name`,
      type: "name_field",
      title: "Name of bank account holder",
      label: {
        first_name: "First name",
        last_name: "Last name"
      },
      required: required,
      display_if: {
        [`${draft ? "draft-" : ""}policy-bank_holder`]: "someone_else"
      },
      errors: {
        first_name_required: "Required",
        last_name_required: "Required",
        field_required: "Required"
      },
      eim: hasEim("bank_holder_name", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-bank_holder_name` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}bank_holder-email`,
      type: "free_text_field",
      label: "Bank account holder’s email address (they receive the pre-authorized debit agreement to sign)",
      validation: "email",
      required: required,
      display_if: {
        [`${draft ? "draft-" : ""}policy-bank_holder`]: "someone_else"
      },
      errors: {
        invalid_value: "Enter a valid value",
        field_required: "Required"
      },
      eim: hasEim("bank_holder_email", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-bank_holder-email` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-joint_bank_holder`,
      type: "radio_group",
      title: "Is there a joint bank account holder who must also sign?",
      options: [
        {
          value: "yes",
          label: "Yes"
        },
        {
          value: "no",
          label: "No"
        }
      ],
      required: required,
      errors: {
        field_required: "Required"
      },
      eim: hasEim("joint_bank_holder", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-joint_bank_holder` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-joint_bank_holder_name`,
      type: "name_field",
      title: "Name of joint bank account holder",
      label: {
        first_name: "First name",
        last_name: "Last name"
      },
      required: required,
      display_if: {
        [`${draft ? "draft-" : ""}policy-joint_bank_holder`]: "yes"
      },
      errors: {
        first_name_required: "Required",
        last_name_required: "Required",
        field_required: "Required"
      },
      eim: hasEim("joint_bank_holder_name", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-joint_bank_holder_name` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}joint_bank_holder-email`,
      type: "free_text_field",
      label: "Joint bank account holder’s email address",
      validation: "email",
      required: required,
      display_if: {
        [`${draft ? "draft-" : ""}policy-joint_bank_holder`]: "yes"
      },
      errors: {
        invalid_value: "Enter a valid value",
        field_required: "Required"
      },
      eim: hasEim("joint_bank_holder_email", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-joint_bank_holder-email` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-investor_1_signs_pad`,
      type: "data_injector",
      value: "yes",
      display_if: {
        [`${draft ? "draft-" : ""}policy-bank_holder`]: "first_insured"
      }
    },
    {
      id: `${draft ? "draft-" : ""}policy-investor_2_signs_pad`,
      type: "data_injector",
      value: "yes",
      display_if: {
        [`${draft ? "draft-" : ""}policy-bank_holder`]: "joint_insured"
      }
    },
    {
      id: `${draft ? "draft-" : ""}policy-owner_signs_pad`,
      type: "data_injector",
      value: "yes",
      display_if: {
        [`${draft ? "draft-" : ""}policy-bank_holder`]: "first_owner"
      }
    },
    {
      id: `${draft ? "draft-" : ""}policy-bank_holder_signs_pad`,
      type: "data_injector",
      value: "yes",
      display_if: {
        [`${draft ? "draft-" : ""}policy-bank_holder`]: "someone_else"
      }
    },
    {
      id: `${draft ? "draft-" : ""}policy-bank_account_type`,
      type: "radio_group",
      title: "Type of bank account",
      options: [
        {
          value: "chequing",
          label: "Chequing"
        },
        {
          value: "savings",
          label: "Savings"
        },
        {
          value: "business",
          label: "Business"
        }
      ],
      required: required,
      errors: {
        field_required: "Required"
      },
      eim: hasEim("bank_account_type", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-bank_account_type` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-debit_day`,
      type: "radio_group",
      title: "Debit day",
      options: [
        {
          value: "same_day",
          label: "Same day as the policy effective date"
        },
        {
          value: "different_day",
          label: "On a different day, specify between 1 and 28:"
        }
      ],
      required: required,
      errors: {
        field_required: "Required"
      },
      eim: hasEim("debit_day", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-debit_day` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-debit_day_number`,
      type: "number_field",
      label: "Day of the month (1 to 28)",
      min: 1,
      max: 28,
      required: required,
      display_if: {
        [`${draft ? "draft-" : ""}policy-debit_day`]: "different_day"
      },
      errors: {
        invalid_value: "Enter a valid number",
        field_required: "Required"
      },
      eim: hasEim("debit_day_number", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-debit_day_number` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${d}investor_1-bank_institution_list`,
      type: "options_list",
      label: "Financial institution",
      options: [
        ...bankingInstitutions.map(({ number, name }) => ({
          value: `${number} - ${name}`,
          label: `${number} - ${name}`
        })),
        {
          value: "Other",
          label: "Other (not listed)"
        }
      ],
      required: required,
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-investor_1-bank_institution_list` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${d}investor_1-bank_info_auto`,
      type: "iframe_loader",
      src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
      height: "0px",
      input_mapping: {
        institution: `${d}investor_1-bank_institution_list.value`
      },
      meta_data: {
        onRegistered: convertToString(bankInfoAuto),
        onUpdated: convertToString(bankInfoAuto)
      }
    },
    {
      id: `${draft ? "draft-" : ""}investor_1-bank_institution_name`,
      type: "free_text_field",
      label: "Name of financial institution",
      required: required,
      disabled: bankAutoInfoCondition,
      errors: {
        field_required: "Required"
      },
      max_length: 69,
      eim: hasEim("bank_institution_name", fragment_params),
      binding: [
        { condition: bankAutoInfoCondition, copy_value: `${d}investor_1-bank_info_auto.name` },
        ...(is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-investor_1-bank_institution_name` }] : [])
      ],
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}investor_1-bank_transit`,
      type: "free_text_field",
      label: "Transit number (5 digits)",
      mask: "#####",
      required: required,
      errors: {
        invalid_value: "Enter a valid value",
        field_required: "Required"
      },
      eim: hasEim("bank_transit", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-investor_1-bank_transit` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}investor_1-bank_code`,
      type: "free_text_field",
      label: "Bank code (3 digits)",
      mask: "###",
      required: required,
      disabled: bankAutoInfoCondition,
      errors: {
        invalid_value: "Enter a valid value",
        field_required: "Required"
      },
      eim: hasEim("bank_code", fragment_params),
      binding: [
        { condition: bankAutoInfoCondition, copy_value: `${d}investor_1-bank_info_auto.number` },
        ...(is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-investor_1-bank_code` }] : [])
      ],
      editable: is_client ? true : undefined
    },
    {
      id: `${d}investor_1-bank_check`,
      type: "iframe_loader",
      src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
      height: "0px",
      input_mapping: {
        code: `${d}investor_1-bank_code`,
        transit: `${d}investor_1-bank_transit`,
        account: `${d}investor_1-bank_account_number`
      },
      meta_data: {
        onRegistered: convertToString(bankCheck),
        onUpdated: convertToString(bankCheck),
        rules: ACCOUNT_RULES.map(({ key, codes, lengths, min, max }) => ({ key, codes, lengths, min, max })),
        defaultRule: { key: DEFAULT_ACCOUNT_RULE.key, min: DEFAULT_ACCOUNT_RULE.min, max: DEFAULT_ACCOUNT_RULE.max }
      }
    },
    // Branch address lookup, as in form-fragments' banking_information_section:
    // routing number -> branch_db_filtered_results (CSV query) -> branch_search (match).
    {
      id: `${d}investor_1-routing_no_for_branch_search`,
      type: "iframe_loader",
      src: "https://mako-public.s3.ca-central-1.amazonaws.com/general_function.min.html?v=2",
      height: "0px",
      input_mapping: {
        transit: `${d}investor_1-bank_transit`,
        institution: `${d}investor_1-bank_code`
      },
      meta_data: {
        onUpdated: "return ('0' + (inputData.institution || '') + (inputData.transit || ''));"
      }
    },
    {
      id: `${d}investor_1-branch_db_filtered_results`,
      type: "iframe_loader",
      src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/pull-option-list_v2.html",
      height: "0px",
      meta_data: {
        url: BRANCH_CSV_URL,
        appScriptUrl: BRANCH_APP_SCRIPT_URL
      },
      input_mapping: {
        query: `${d}investor_1-routing_no_for_branch_search`
      },
      display_if: branchSearchReady
    },
    {
      id: `${d}investor_1-branch_search`,
      type: "iframe_loader",
      src: "https://mako-public.s3.ca-central-1.amazonaws.com/general_function.min.html?v=2",
      height: "0px",
      input_mapping: {
        results: `${d}investor_1-branch_db_filtered_results.filteredCsv`,
        transit: `${d}investor_1-bank_transit`,
        institution: `${d}investor_1-bank_code`
      },
      meta_data: {
        onUpdated: convertToString(branchSearch)
      },
      display_if: branchSearchReady
    },
    {
      id: `${d}investor_1-wait_for_branch_search`,
      type: "iframe_loader",
      src: "https://mako-public.s3.ca-central-1.amazonaws.com/general_function.min.html?v=2",
      height: "0px",
      input_mapping: {},
      meta_data: {
        onUpdated: "return false;"
      },
      required: true,
      errors: {
        field_required: "Wait a moment while we look up the branch address."
      },
      display_if: {
        $and: [branchSearchReady, { [`${d}investor_1-branch_db_filtered_results.isLoading`]: true }]
      }
    },
    {
      id: `${d}investor_1-branch_no_match_note`,
      type: "form_note",
      value: "We couldn’t find a branch for this transit and bank code. Check the numbers, or enter the branch address below.",
      display_if: {
        $and: [
          branchSearchReady,
          { [`${d}investor_1-branch_db_filtered_results.isLoading`]: false },
          { [`${d}investor_1-branch_search.no_match`]: "no_match" }
        ]
      }
    },
    {
      id: `${d}investor_1-branch_address_manual`,
      type: "checkbox_group",
      options: [
        {
          value: "yes",
          label: "Enter the branch address myself"
        }
      ],
      display_if: {
        $and: [branchSearchReady, { [`${d}investor_1-branch_search.no_match`]: "" }]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-investor_1-branch_address_manual` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}investor_1-bank_institution_address`,
      type: "free_text_field",
      label: "Address of financial institution",
      required: required,
      disabled: branchFoundCondition,
      errors: {
        field_required: "Required"
      },
      eim: hasEim("bank_institution_address", fragment_params),
      binding: [
        { condition: branchFoundCondition, copy_value: `${d}investor_1-branch_search.full` },
        ...(is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-investor_1-bank_institution_address` }] : [])
      ],
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}investor_1-bank_account_number`,
      type: "free_text_field",
      label: "Bank account number",
      mask: "#*",
      required: required,
      custom_validations: Object.fromEntries(
        [...ACCOUNT_RULES, DEFAULT_ACCOUNT_RULE].map(({ key }) => [
          key,
          {
            $or: [
              { [`${d}investor_1-bank_check.rule`]: { $ne: key } },
              { [`${d}investor_1-bank_check.account_ok`]: true }
            ]
          }
        ])
      ),
      errors: {
        field_required: "Required",
        invalid_value: "Enter digits only",
        ...Object.fromEntries([...ACCOUNT_RULES, DEFAULT_ACCOUNT_RULE].map(({ key, error }) => [key, error]))
      },
      max_length: 12,
      eim: hasEim("bank_account_number", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-investor_1-bank_account_number` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}investor_1-bank_scotiabank_transit`,
      type: "free_text_field",
      label: "Transit number (Scotiabank only): the additional transit number under the cheque amount line",
      max_length: 26,
      display_if: {
        [`${d}investor_1-bank_institution_list.value`]: {
          $in: ["002 - Scotiabank (The Bank of Nova Scotia)", "Other"]
        }
      },
      eim: hasEim("bank_scotiabank_transit", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-investor_1-bank_scotiabank_transit` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-debit_amount`,
      type: "currency_field",
      label: "Debit amount",
      currency: "CAD",
      required: required,
      errors: {
        field_required: "Required"
      },
      eim: hasEim("debit_amount", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-debit_amount` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}investor_1-bank_account_ifl`,
      type: "iframe_loader",
      src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
      height: "0px",
      input_mapping: {
        name: `${draft ? "draft-" : ""}investor_1-bank_institution_name`,
        address: `${draft ? "draft-" : ""}investor_1-bank_institution_address`,
        transit: `${draft ? "draft-" : ""}investor_1-bank_transit`,
        code: `${draft ? "draft-" : ""}investor_1-bank_code`,
        account: `${draft ? "draft-" : ""}investor_1-bank_account_number`,
        scotia: `${draft ? "draft-" : ""}investor_1-bank_scotiabank_transit`
      },
      meta_data: {
        onRegistered: "inputData = inputData || {}; var o = {name: inputData.name, address: inputData.address, transit: inputData.transit, code: inputData.code, account: inputData.account, scotia: inputData.scotia}; if (!o.account) { return null; } return o;",
        onUpdated: "inputData = inputData || {}; var o = {name: inputData.name, address: inputData.address, transit: inputData.transit, code: inputData.code, account: inputData.account, scotia: inputData.scotia}; if (!o.account) { return null; } return o;"
      },
      display_if: {
        [`${draft ? "draft-" : ""}policy-bank_holder`]: "first_insured"
      },
      eim: has_eim ? {
        pipeline_association_label: "Investor 1",
        field_keys: {
          name: {
            field_key: "investor-bank_institution_name",
            primitive_type: "EIM::String"
          },
          address: {
            field_key: "investor-bank_institution_address",
            primitive_type: "EIM::String"
          },
          transit: {
            field_key: "investor-bank_transit",
            primitive_type: "EIM::String"
          },
          code: {
            field_key: "investor-bank_code",
            primitive_type: "EIM::String"
          },
          account: {
            field_key: "investor-bank_account_number",
            primitive_type: "EIM::String"
          },
          scotia: {
            field_key: "investor-bank_scotiabank_transit",
            primitive_type: "EIM::String"
          }
        }
      } : undefined
    },
    {
      id: `${draft ? "draft-" : ""}investor_2-bank_account_ifl`,
      type: "iframe_loader",
      src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
      height: "0px",
      input_mapping: {
        name: `${draft ? "draft-" : ""}investor_1-bank_institution_name`,
        address: `${draft ? "draft-" : ""}investor_1-bank_institution_address`,
        transit: `${draft ? "draft-" : ""}investor_1-bank_transit`,
        code: `${draft ? "draft-" : ""}investor_1-bank_code`,
        account: `${draft ? "draft-" : ""}investor_1-bank_account_number`,
        scotia: `${draft ? "draft-" : ""}investor_1-bank_scotiabank_transit`
      },
      meta_data: {
        onRegistered: "inputData = inputData || {}; var o = {name: inputData.name, address: inputData.address, transit: inputData.transit, code: inputData.code, account: inputData.account, scotia: inputData.scotia}; if (!o.account) { return null; } return o;",
        onUpdated: "inputData = inputData || {}; var o = {name: inputData.name, address: inputData.address, transit: inputData.transit, code: inputData.code, account: inputData.account, scotia: inputData.scotia}; if (!o.account) { return null; } return o;"
      },
      display_if: {
        [`${draft ? "draft-" : ""}policy-bank_holder`]: "joint_insured"
      },
      eim: has_eim ? {
        pipeline_association_label: "Investor 2",
        field_keys: {
          name: {
            field_key: "investor-bank_institution_name",
            primitive_type: "EIM::String"
          },
          address: {
            field_key: "investor-bank_institution_address",
            primitive_type: "EIM::String"
          },
          transit: {
            field_key: "investor-bank_transit",
            primitive_type: "EIM::String"
          },
          code: {
            field_key: "investor-bank_code",
            primitive_type: "EIM::String"
          },
          account: {
            field_key: "investor-bank_account_number",
            primitive_type: "EIM::String"
          },
          scotia: {
            field_key: "investor-bank_scotiabank_transit",
            primitive_type: "EIM::String"
          }
        }
      } : undefined
    }
  ].filter(({ should_compile }) => should_compile || should_compile === undefined);

  removeShouldCompile(fields);
  return applyDisplayIf(fields, display_if);
};
