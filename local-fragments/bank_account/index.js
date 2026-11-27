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

export default ({ fragment_params, display_if }) => {
  const { prefix, required, has_eim, draft = false, is_client = false, is_joint_insured = false, party = "investor", key = "" } = fragment_params;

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
      id: `${draft ? "draft-" : ""}investor_1-bank_institution_name`,
      type: "free_text_field",
      label: "Name of financial institution",
      required: required,
      errors: {
        field_required: "Required"
      },
      max_length: 69,
      eim: hasEim("bank_institution_name", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-investor_1-bank_institution_name` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}investor_1-bank_institution_address`,
      type: "free_text_field",
      label: "Address of financial institution",
      required: required,
      errors: {
        field_required: "Required"
      },
      max_length: 69,
      eim: hasEim("bank_institution_address", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-investor_1-bank_institution_address` }] : undefined,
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
      errors: {
        invalid_value: "Enter a valid value",
        field_required: "Required"
      },
      eim: hasEim("bank_code", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-investor_1-bank_code` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}investor_1-bank_account_number`,
      type: "free_text_field",
      label: "Bank account number",
      required: required,
      errors: {
        field_required: "Required"
      },
      max_length: 23,
      eim: hasEim("bank_account_number", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-investor_1-bank_account_number` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}investor_1-bank_scotiabank_transit`,
      type: "free_text_field",
      label: "Transit number (Scotiabank only): the additional transit number under the cheque amount line",
      max_length: 26,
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
