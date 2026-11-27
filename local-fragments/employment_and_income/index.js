/**
 * Work and income for one insured (17-8921 9.x, 17-8908 2.1 employer and 14.10 / 14.11).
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
      id: `${prefix}-employment_status`,
      type: "radio_group",
      title: "What is your employment status?",
      options: [
        {
          value: "employed",
          label: "Employed"
        },
        {
          value: "self_employed",
          label: "Self-employed"
        },
        {
          value: "unemployed",
          label: "Unemployed"
        },
        {
          value: "retired",
          label: "Retired"
        },
        {
          value: "stay_at_home",
          label: "Stay-at-home parent/partner"
        },
        {
          value: "student",
          label: "Student"
        }
      ],
      required: required,
      errors: {
        field_required: "Required"
      },
      display_if: {
        "context.application_form": "17-8921"
      },
      should_compile: (party === "investor") && (!is_joint_insured),
      eim: hasEim("employment_status", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-employment_status` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-occupation`,
      type: "free_text_field",
      label: "Occupation and title",
      required: required,
      display_if: {
        $or: [
          {
            $and: [
              {
                "context.application_form": "17-8921"
              },
              {
                [`${prefix}-employment_status`]: {
                  $in: [
                    "employed",
                    "self_employed"
                  ]
                }
              }
            ]
          },
          {
            "context.application_form": "17-8908"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 95,
      should_compile: (party === "investor") && (!is_joint_insured),
      eim: hasEim("occupation", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-occupation` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-employer_business`,
      type: "free_text_field",
      label: "Nature/type of business",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-a8908_work_status`]: "working"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 95,
      should_compile: (party === "investor") && (!is_joint_insured),
      eim: hasEim("employer_business", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-employer_business` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-employer_name`,
      type: "free_text_field",
      label: "Name of employer",
      required: false,
      display_if: {
        $or: [
          {
            $and: [
              {
                "context.application_form": "17-8921"
              },
              {
                [`${prefix}-employment_status`]: "employed"
              }
            ]
          },
          {
            "context.application_form": "17-8908"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 52,
      required_if: {
        "context.application_form": "17-8921"
      },
      should_compile: (party === "investor") && (!is_joint_insured),
      eim: hasEim("employer_name", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-employer_name` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-employer_address`,
      type: "address_field",
      title: "Employer’s address",
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-employer_name`]: {
              $truthy: true
            }
          }
        ]
      },
      should_compile: (party === "investor") && (!is_joint_insured),
      eim: hasEim("employer_address", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-employer_address` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-employer_address_line`,
      type: "iframe_loader",
      src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
      height: "0px",
      input_mapping: {
        address: `${prefix}-employer_address`
      },
      meta_data: {
        onRegistered: "inputData = inputData || {}; var a = inputData.address || {}; var num = [a.unit_number, a.building_number].filter(function (x) { return !!x; }).join('-'); var line = [num, a.street_name].filter(function (x) { return !!x; }).join(' '); return line || null;",
        onUpdated: "inputData = inputData || {}; var a = inputData.address || {}; var num = [a.unit_number, a.building_number].filter(function (x) { return !!x; }).join('-'); var line = [num, a.street_name].filter(function (x) { return !!x; }).join(' '); return line || null;"
      },
      display_if: {
        "context.application_form": "17-8908"
      },
      should_compile: party === "investor"
    },
    {
      id: `${prefix}-f8_employment_heading`,
      type: "form_paragraph",
      value: "Employment and income",
      style: "background: #D5E8F9; padding: 8px; border-radius: 4px; border-left: 3px solid #2D8DE2; margin-bottom: 12px; display: inline-block; font-weight: bold; font-size: 14px;",
      display_if: {
        "context.application_form": "17-8908"
      },
      should_compile: party === "investor"
    },
    {
      id: `${prefix}-a8908_work_status`,
      type: "radio_group",
      title: "Which describes you?",
      options: [
        {
          value: "working",
          label: "Employed or self-employed"
        },
        {
          value: "retired",
          label: "Retired or unemployed"
        },
        {
          value: "home",
          label: "Stay-at-home parent/partner or student"
        }
      ],
      required: required,
      errors: {
        field_required: "Required"
      },
      display_if: {
        "context.application_form": "17-8908"
      },
      should_compile: party === "investor",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_work_status` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      display_if: {
        $or: [
          {
            $and: [
              {
                "context.application_form": "17-8921"
              },
              {
                [`${prefix}-employment_status`]: {
                  $in: [
                    "employed",
                    "self_employed"
                  ]
                }
              }
            ]
          },
          {
            $and: [
              {
                "context.application_form": "17-8908"
              },
              {
                [`${prefix}-a8908_work_status`]: "working"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required",
        invalid_value: "Enter a valid number"
      },
      id: `${prefix}-years_employed`,
      label: "Number of years with the employer, or number of years self-employed",
      min: 0,
      required: required,
      type: "number_field",
      should_compile: (party === "investor") && (is_joint_insured),
      eim: has_eim ? {
        field_key: "investor-years_employed",
        pipeline_association_label: "Investor 2"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-years_employed` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-years_employed`,
      type: "number_field",
      label: "Number of years with the employer, or number of years self-employed",
      min: 0,
      required: required,
      display_if: {
        $or: [
          {
            $and: [
              {
                "context.application_form": "17-8921"
              },
              {
                [`${prefix}-employment_status`]: {
                  $in: [
                    "employed",
                    "self_employed"
                  ]
                }
              }
            ]
          },
          {
            $and: [
              {
                "context.application_form": "17-8908"
              },
              {
                [`${prefix}-a8908_work_status`]: "working"
              }
            ]
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid number",
        field_required: "Required"
      },
      should_compile: (party === "investor") && (!is_joint_insured),
      eim: hasEim("years_employed", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-years_employed` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      currency: "CAD",
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-a8908_work_status`]: "working"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      id: `${prefix}-annual_earned_income`,
      label: "c) Annual earned income (current year projected)",
      required: required,
      type: "currency_field",
      should_compile: (party === "investor") && (is_joint_insured),
      eim: has_eim ? {
        field_key: "investor-annual_earned_income",
        pipeline_association_label: "Investor 2"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-annual_earned_income` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-annual_earned_income`,
      type: "currency_field",
      label: "c) Annual earned income (current year projected)",
      currency: "CAD",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-a8908_work_status`]: "working"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      should_compile: (party === "investor") && (!is_joint_insured),
      eim: hasEim("annual_earned_income", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-annual_earned_income` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      currency: "CAD",
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-a8908_work_status`]: "working"
          }
        ]
      },
      id: `${prefix}-annual_bonus`,
      label: "Annual bonus",
      type: "currency_field",
      should_compile: (party === "investor") && (is_joint_insured),
      eim: has_eim ? {
        field_key: "investor-annual_bonus",
        pipeline_association_label: "Investor 2"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-annual_bonus` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-annual_bonus`,
      type: "currency_field",
      label: "Annual bonus",
      currency: "CAD",
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-a8908_work_status`]: "working"
          }
        ]
      },
      should_compile: (party === "investor") && (!is_joint_insured),
      eim: hasEim("annual_bonus", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-annual_bonus` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      currency: "CAD",
      display_if: {
        "context.application_form": "17-8908"
      },
      id: `${prefix}-annual_unearned_income`,
      label: "Annual unearned income",
      type: "currency_field",
      should_compile: (party === "investor") && (is_joint_insured),
      eim: has_eim ? {
        field_key: "investor-annual_unearned_income",
        pipeline_association_label: "Investor 2"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-annual_unearned_income` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-annual_unearned_income`,
      type: "currency_field",
      label: "Annual unearned income",
      currency: "CAD",
      display_if: {
        "context.application_form": "17-8908"
      },
      should_compile: (party === "investor") && (!is_joint_insured),
      eim: hasEim("annual_unearned_income", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-annual_unearned_income` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-annual_unearned_income`]: {
              $truthy: true
            }
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      id: `${prefix}-unearned_income_source`,
      label: "Source of unearned income",
      max_length: 95,
      required: required,
      type: "free_text_field",
      should_compile: (party === "investor") && (is_joint_insured),
      eim: has_eim ? {
        field_key: "investor-unearned_income_source",
        pipeline_association_label: "Investor 2"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-unearned_income_source` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-unearned_income_source`,
      type: "free_text_field",
      label: "Source of unearned income",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-annual_unearned_income`]: {
              $truthy: true
            }
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 95,
      should_compile: (party === "investor") && (!is_joint_insured),
      eim: hasEim("unearned_income_source", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-unearned_income_source` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-other_income_retired`,
      type: "free_text_field",
      label: "d) If retired or unemployed: income from other sources",
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-a8908_work_status`]: "retired"
          }
        ]
      },
      max_length: 43,
      should_compile: party === "investor",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-other_income_retired` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-prior_occupation`,
      type: "free_text_field",
      label: "Prior occupation",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-a8908_work_status`]: "retired"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 49,
      should_compile: party === "investor",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-prior_occupation` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-other_income_home`,
      type: "free_text_field",
      label: "If stay-at-home parent/partner or student: income from other sources",
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-a8908_work_status`]: "home"
          }
        ]
      },
      max_length: 43,
      should_compile: party === "investor",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-other_income_home` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-dependent_on`,
      type: "free_text_field",
      label: "On whom are you dependent?",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-a8908_work_status`]: "home"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 49,
      should_compile: party === "investor",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-dependent_on` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-supporter_occupation`,
      type: "free_text_field",
      label: "Their occupation",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-a8908_work_status`]: "home"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 43,
      should_compile: party === "investor",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-supporter_occupation` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-supporter_unearned_source`,
      type: "free_text_field",
      label: "Their source of unearned income",
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-a8908_work_status`]: "home"
          }
        ]
      },
      max_length: 49,
      should_compile: party === "investor",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-supporter_unearned_source` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-supporter_earned_income`,
      type: "currency_field",
      label: "Their annual earned income",
      currency: "CAD",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-a8908_work_status`]: "home"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      should_compile: party === "investor",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-supporter_earned_income` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-supporter_bonus`,
      type: "currency_field",
      label: "Their annual bonus",
      currency: "CAD",
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-a8908_work_status`]: "home"
          }
        ]
      },
      should_compile: party === "investor",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-supporter_bonus` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-supporter_unearned_income`,
      type: "currency_field",
      label: "Their annual unearned income",
      currency: "CAD",
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-a8908_work_status`]: "home"
          }
        ]
      },
      should_compile: party === "investor",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-supporter_unearned_income` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-supporter_life_coverage`,
      type: "currency_field",
      label: "Their life insurance in force",
      currency: "CAD",
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-a8908_work_status`]: "home"
          }
        ]
      },
      should_compile: party === "investor",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-supporter_life_coverage` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-supporter_ci_coverage`,
      type: "currency_field",
      label: "Their critical illness insurance in force",
      currency: "CAD",
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-a8908_work_status`]: "home"
          }
        ]
      },
      should_compile: party === "investor",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-supporter_ci_coverage` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-supporter_di_coverage`,
      type: "currency_field",
      label: "Their disability insurance in force",
      currency: "CAD",
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-a8908_work_status`]: "home"
          }
        ]
      },
      should_compile: party === "investor",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-supporter_di_coverage` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-employment_line`,
      type: "iframe_loader",
      src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
      height: "0px",
      input_mapping: {
        status: `${prefix}-employment_status`,
        employer: `${prefix}-employer_name`,
        years: `${prefix}-years_employed`
      },
      meta_data: {
        onRegistered: "inputData = inputData || {}; var s = inputData.status; var emp = inputData.employer; var y = inputData.years; if (!s) { return null; } var who = s === 'self_employed' ? 'Self-employed' : (emp || ''); var yrs = (y || y === 0) && String(y) !== '' ? String(y) + (String(y) === '1' ? ' year' : ' years') : ''; var out = [who, yrs].filter(function (x) { return !!x; }).join(', '); return out || null;",
        onUpdated: "inputData = inputData || {}; var s = inputData.status; var emp = inputData.employer; var y = inputData.years; if (!s) { return null; } var who = s === 'self_employed' ? 'Self-employed' : (emp || ''); var yrs = (y || y === 0) && String(y) !== '' ? String(y) + (String(y) === '1' ? ' year' : ' years') : ''; var out = [who, yrs].filter(function (x) { return !!x; }).join(', '); return out || null;"
      },
      display_if: {
        "context.application_form": "17-8921"
      },
      should_compile: party === "investor"
    },
    {
      currency: "CAD",
      display_if: {
        "context.application_form": "17-8921"
      },
      errors: {
        field_required: "Required"
      },
      id: `${prefix}-annual_income`,
      label: "Annual income from all sources",
      required: required,
      type: "currency_field",
      should_compile: (party === "investor") && (is_joint_insured),
      eim: has_eim ? {
        field_key: "investor-annual_income",
        pipeline_association_label: "Investor 2"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-annual_income` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-annual_income`,
      type: "currency_field",
      label: "Annual income from all sources",
      currency: "CAD",
      required: required,
      errors: {
        field_required: "Required"
      },
      display_if: {
        "context.application_form": "17-8921"
      },
      should_compile: (party === "investor") && (!is_joint_insured),
      eim: hasEim("annual_income", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-annual_income` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      display_if: {
        "context.application_form": "17-8921"
      },
      errors: {
        field_required: "Required"
      },
      id: `${prefix}-employment_status`,
      options: [
        {
          label: "Employed",
          value: "employed"
        },
        {
          label: "Self-employed",
          value: "self_employed"
        },
        {
          label: "Unemployed",
          value: "unemployed"
        },
        {
          label: "Retired",
          value: "retired"
        },
        {
          label: "Stay-at-home parent/partner",
          value: "stay_at_home"
        },
        {
          label: "Student",
          value: "student"
        }
      ],
      required: required,
      title: "What is your employment status?",
      type: "radio_group",
      should_compile: (party === "investor") && (is_joint_insured),
      eim: has_eim ? {
        field_key: "investor-employment_status",
        pipeline_association_label: "Investor 2"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-employment_status` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      display_if: {
        $or: [
          {
            $and: [
              {
                "context.application_form": "17-8921"
              },
              {
                [`${prefix}-employment_status`]: {
                  $in: [
                    "employed",
                    "self_employed"
                  ]
                }
              }
            ]
          },
          {
            "context.application_form": "17-8908"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      id: `${prefix}-occupation`,
      label: "Occupation and title",
      max_length: 95,
      required: required,
      type: "free_text_field",
      should_compile: (party === "investor") && (is_joint_insured),
      eim: has_eim ? {
        field_key: "investor-occupation",
        pipeline_association_label: "Investor 2"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-occupation` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-a8908_work_status`]: "working"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      id: `${prefix}-employer_business`,
      label: "Nature/type of business",
      max_length: 95,
      required: required,
      type: "free_text_field",
      should_compile: (party === "investor") && (is_joint_insured),
      eim: has_eim ? {
        field_key: "investor-employer_business",
        pipeline_association_label: "Investor 2"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-employer_business` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      display_if: {
        $or: [
          {
            $and: [
              {
                "context.application_form": "17-8921"
              },
              {
                [`${prefix}-employment_status`]: "employed"
              }
            ]
          },
          {
            "context.application_form": "17-8908"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      id: `${prefix}-employer_name`,
      label: "Name of employer",
      max_length: 95,
      required: false,
      required_if: {
        "context.application_form": "17-8921"
      },
      type: "free_text_field",
      should_compile: (party === "investor") && (is_joint_insured),
      eim: has_eim ? {
        field_key: "investor-employer_name",
        pipeline_association_label: "Investor 2"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-employer_name` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-employer_name`]: {
              $truthy: true
            }
          }
        ]
      },
      id: `${prefix}-employer_address`,
      title: "Employer’s address",
      type: "address_field",
      should_compile: (party === "investor") && (is_joint_insured),
      eim: has_eim ? {
        field_key: "investor-employer_address",
        pipeline_association_label: "Investor 2"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-employer_address` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-employment_bucket`,
      type: "radio_group",
      title: "First owner: which describes you?",
      options: [
        {
          value: "employed",
          label: "Currently employed (including self-employed)"
        },
        {
          value: "retired",
          label: "Retired or unemployed"
        },
        {
          value: "home",
          label: "Stay-at-home parent/partner or student"
        }
      ],
      required: required,
      display_if: {
        $and: [
          {
            [`${draft ? "draft-" : ""}policy-owner_kind`]: "person"
          },
          {
            $or: [
              {
                "context.application_form": {
                  $ne: "17-8908"
                }
              },
              {
                [`${prefix}-type`]: "as_named"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      should_compile: party === "owner",
      eim: has_eim ? {
        field_key: "policy-owner_1_employment_bucket",
        pipeline_association_label: "Policy"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-employment_bucket` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-occupation_title`,
      type: "free_text_field",
      label: "Your occupation or title",
      required: required,
      display_if: {
        $and: [
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-owner_kind`]: "person"
              },
              {
                [`${prefix}-employment_bucket`]: "employed"
              }
            ]
          },
          {
            $or: [
              {
                "context.application_form": {
                  $ne: "17-8908"
                }
              },
              {
                [`${prefix}-type`]: "as_named"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 95,
      should_compile: party === "owner",
      eim: has_eim ? {
        field_key: "policy-owner_1_occupation_title",
        pipeline_association_label: "Policy"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-occupation_title` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-employer`,
      type: "free_text_field",
      label: "Name of your employer",
      required: required,
      display_if: {
        $and: [
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-owner_kind`]: "person"
              },
              {
                [`${prefix}-employment_bucket`]: "employed"
              }
            ]
          },
          {
            $or: [
              {
                "context.application_form": {
                  $ne: "17-8908"
                }
              },
              {
                [`${prefix}-type`]: "as_named"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 95,
      should_compile: party === "owner",
      eim: has_eim ? {
        field_key: "policy-owner_1_employer",
        pipeline_association_label: "Policy"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-employer` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-employer_business`,
      type: "free_text_field",
      label: "Nature of your employer’s business",
      required: required,
      display_if: {
        $and: [
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-owner_kind`]: "person"
              },
              {
                [`${prefix}-employment_bucket`]: "employed"
              }
            ]
          },
          {
            $or: [
              {
                "context.application_form": {
                  $ne: "17-8908"
                }
              },
              {
                [`${prefix}-type`]: "as_named"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 95,
      should_compile: party === "owner",
      eim: has_eim ? {
        field_key: "policy-owner_1_employer_business",
        pipeline_association_label: "Policy"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-employer_business` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-other_income_employed`,
      type: "free_text_field",
      label: "Income from other sources",
      display_if: {
        $and: [
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-owner_kind`]: "person"
              },
              {
                [`${prefix}-employment_bucket`]: "employed"
              }
            ]
          },
          {
            $or: [
              {
                "context.application_form": {
                  $ne: "17-8908"
                }
              },
              {
                [`${prefix}-type`]: "as_named"
              }
            ]
          }
        ]
      },
      max_length: 95,
      should_compile: party === "owner",
      eim: has_eim ? {
        field_key: "policy-owner_1_other_income_employed",
        pipeline_association_label: "Policy"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-other_income_employed` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-recent_occupation`,
      type: "free_text_field",
      label: "Your most recent occupation",
      required: required,
      display_if: {
        $and: [
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-owner_kind`]: "person"
              },
              {
                [`${prefix}-employment_bucket`]: "retired"
              }
            ]
          },
          {
            $or: [
              {
                "context.application_form": {
                  $ne: "17-8908"
                }
              },
              {
                [`${prefix}-type`]: "as_named"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 95,
      should_compile: party === "owner",
      eim: has_eim ? {
        field_key: "policy-owner_1_recent_occupation",
        pipeline_association_label: "Policy"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-recent_occupation` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-recent_employer`,
      type: "free_text_field",
      label: "Your most recent employer",
      required: required,
      display_if: {
        $and: [
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-owner_kind`]: "person"
              },
              {
                [`${prefix}-employment_bucket`]: "retired"
              }
            ]
          },
          {
            $or: [
              {
                "context.application_form": {
                  $ne: "17-8908"
                }
              },
              {
                [`${prefix}-type`]: "as_named"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 95,
      should_compile: party === "owner",
      eim: has_eim ? {
        field_key: "policy-owner_1_recent_employer",
        pipeline_association_label: "Policy"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-recent_employer` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-recent_employer_business`,
      type: "free_text_field",
      label: "Nature of your most recent employer’s business",
      required: required,
      display_if: {
        $and: [
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-owner_kind`]: "person"
              },
              {
                [`${prefix}-employment_bucket`]: "retired"
              }
            ]
          },
          {
            $or: [
              {
                "context.application_form": {
                  $ne: "17-8908"
                }
              },
              {
                [`${prefix}-type`]: "as_named"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 95,
      should_compile: party === "owner",
      eim: has_eim ? {
        field_key: "policy-owner_1_recent_employer_business",
        pipeline_association_label: "Policy"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-recent_employer_business` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-other_income_retired`,
      type: "free_text_field",
      label: "Income from other sources",
      display_if: {
        $and: [
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-owner_kind`]: "person"
              },
              {
                [`${prefix}-employment_bucket`]: "retired"
              }
            ]
          },
          {
            $or: [
              {
                "context.application_form": {
                  $ne: "17-8908"
                }
              },
              {
                [`${prefix}-type`]: "as_named"
              }
            ]
          }
        ]
      },
      max_length: 95,
      should_compile: party === "owner",
      eim: has_eim ? {
        field_key: "policy-owner_1_other_income_retired",
        pipeline_association_label: "Policy"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-other_income_retired` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-other_income_home`,
      type: "free_text_field",
      label: "Income from other sources",
      display_if: {
        $and: [
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-owner_kind`]: "person"
              },
              {
                [`${prefix}-employment_bucket`]: "home"
              }
            ]
          },
          {
            $or: [
              {
                "context.application_form": {
                  $ne: "17-8908"
                }
              },
              {
                [`${prefix}-type`]: "as_named"
              }
            ]
          }
        ]
      },
      max_length: 95,
      should_compile: party === "owner",
      eim: has_eim ? {
        field_key: "policy-owner_1_other_income_home",
        pipeline_association_label: "Policy"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-other_income_home` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-employment_bucket`,
      type: "radio_group",
      title: "Joint owner: which describes you?",
      options: [
        {
          value: "employed",
          label: "Currently employed (including self-employed)"
        },
        {
          value: "retired",
          label: "Retired or unemployed"
        },
        {
          value: "home",
          label: "Stay-at-home parent/partner or student"
        }
      ],
      required: required,
      display_if: {
        $and: [
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-owner_kind`]: "person"
              },
              {
                [`${draft ? "draft-" : ""}policy-joint_owner`]: "yes"
              }
            ]
          },
          {
            $or: [
              {
                "context.application_form": {
                  $ne: "17-8908"
                }
              },
              {
                [`${prefix}-type`]: "as_named"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      should_compile: party === "joint_owner",
      eim: has_eim ? {
        field_key: "policy-owner_2_employment_bucket",
        pipeline_association_label: "Policy"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-employment_bucket` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-occupation_title`,
      type: "free_text_field",
      label: "Your occupation or title",
      required: required,
      display_if: {
        $and: [
          {
            $and: [
              {
                $and: [
                  {
                    [`${draft ? "draft-" : ""}policy-owner_kind`]: "person"
                  },
                  {
                    [`${draft ? "draft-" : ""}policy-joint_owner`]: "yes"
                  }
                ]
              },
              {
                [`${prefix}-employment_bucket`]: "employed"
              }
            ]
          },
          {
            $or: [
              {
                "context.application_form": {
                  $ne: "17-8908"
                }
              },
              {
                [`${prefix}-type`]: "as_named"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 95,
      should_compile: party === "joint_owner",
      eim: has_eim ? {
        field_key: "policy-owner_2_occupation_title",
        pipeline_association_label: "Policy"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-occupation_title` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-employer`,
      type: "free_text_field",
      label: "Name of your employer",
      required: required,
      display_if: {
        $and: [
          {
            $and: [
              {
                $and: [
                  {
                    [`${draft ? "draft-" : ""}policy-owner_kind`]: "person"
                  },
                  {
                    [`${draft ? "draft-" : ""}policy-joint_owner`]: "yes"
                  }
                ]
              },
              {
                [`${prefix}-employment_bucket`]: "employed"
              }
            ]
          },
          {
            $or: [
              {
                "context.application_form": {
                  $ne: "17-8908"
                }
              },
              {
                [`${prefix}-type`]: "as_named"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 95,
      should_compile: party === "joint_owner",
      eim: has_eim ? {
        field_key: "policy-owner_2_employer",
        pipeline_association_label: "Policy"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-employer` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-employer_business`,
      type: "free_text_field",
      label: "Nature of your employer’s business",
      required: required,
      display_if: {
        $and: [
          {
            $and: [
              {
                $and: [
                  {
                    [`${draft ? "draft-" : ""}policy-owner_kind`]: "person"
                  },
                  {
                    [`${draft ? "draft-" : ""}policy-joint_owner`]: "yes"
                  }
                ]
              },
              {
                [`${prefix}-employment_bucket`]: "employed"
              }
            ]
          },
          {
            $or: [
              {
                "context.application_form": {
                  $ne: "17-8908"
                }
              },
              {
                [`${prefix}-type`]: "as_named"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 95,
      should_compile: party === "joint_owner",
      eim: has_eim ? {
        field_key: "policy-owner_2_employer_business",
        pipeline_association_label: "Policy"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-employer_business` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-other_income_employed`,
      type: "free_text_field",
      label: "Income from other sources",
      display_if: {
        $and: [
          {
            $and: [
              {
                $and: [
                  {
                    [`${draft ? "draft-" : ""}policy-owner_kind`]: "person"
                  },
                  {
                    [`${draft ? "draft-" : ""}policy-joint_owner`]: "yes"
                  }
                ]
              },
              {
                [`${prefix}-employment_bucket`]: "employed"
              }
            ]
          },
          {
            $or: [
              {
                "context.application_form": {
                  $ne: "17-8908"
                }
              },
              {
                [`${prefix}-type`]: "as_named"
              }
            ]
          }
        ]
      },
      max_length: 95,
      should_compile: party === "joint_owner",
      eim: has_eim ? {
        field_key: "policy-owner_2_other_income_employed",
        pipeline_association_label: "Policy"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-other_income_employed` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-recent_occupation`,
      type: "free_text_field",
      label: "Your most recent occupation",
      required: required,
      display_if: {
        $and: [
          {
            $and: [
              {
                $and: [
                  {
                    [`${draft ? "draft-" : ""}policy-owner_kind`]: "person"
                  },
                  {
                    [`${draft ? "draft-" : ""}policy-joint_owner`]: "yes"
                  }
                ]
              },
              {
                [`${prefix}-employment_bucket`]: "retired"
              }
            ]
          },
          {
            $or: [
              {
                "context.application_form": {
                  $ne: "17-8908"
                }
              },
              {
                [`${prefix}-type`]: "as_named"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 95,
      should_compile: party === "joint_owner",
      eim: has_eim ? {
        field_key: "policy-owner_2_recent_occupation",
        pipeline_association_label: "Policy"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-recent_occupation` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-recent_employer`,
      type: "free_text_field",
      label: "Your most recent employer",
      required: required,
      display_if: {
        $and: [
          {
            $and: [
              {
                $and: [
                  {
                    [`${draft ? "draft-" : ""}policy-owner_kind`]: "person"
                  },
                  {
                    [`${draft ? "draft-" : ""}policy-joint_owner`]: "yes"
                  }
                ]
              },
              {
                [`${prefix}-employment_bucket`]: "retired"
              }
            ]
          },
          {
            $or: [
              {
                "context.application_form": {
                  $ne: "17-8908"
                }
              },
              {
                [`${prefix}-type`]: "as_named"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 95,
      should_compile: party === "joint_owner",
      eim: has_eim ? {
        field_key: "policy-owner_2_recent_employer",
        pipeline_association_label: "Policy"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-recent_employer` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-recent_employer_business`,
      type: "free_text_field",
      label: "Nature of your most recent employer’s business",
      required: required,
      display_if: {
        $and: [
          {
            $and: [
              {
                $and: [
                  {
                    [`${draft ? "draft-" : ""}policy-owner_kind`]: "person"
                  },
                  {
                    [`${draft ? "draft-" : ""}policy-joint_owner`]: "yes"
                  }
                ]
              },
              {
                [`${prefix}-employment_bucket`]: "retired"
              }
            ]
          },
          {
            $or: [
              {
                "context.application_form": {
                  $ne: "17-8908"
                }
              },
              {
                [`${prefix}-type`]: "as_named"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 95,
      should_compile: party === "joint_owner",
      eim: has_eim ? {
        field_key: "policy-owner_2_recent_employer_business",
        pipeline_association_label: "Policy"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-recent_employer_business` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-other_income_retired`,
      type: "free_text_field",
      label: "Income from other sources",
      display_if: {
        $and: [
          {
            $and: [
              {
                $and: [
                  {
                    [`${draft ? "draft-" : ""}policy-owner_kind`]: "person"
                  },
                  {
                    [`${draft ? "draft-" : ""}policy-joint_owner`]: "yes"
                  }
                ]
              },
              {
                [`${prefix}-employment_bucket`]: "retired"
              }
            ]
          },
          {
            $or: [
              {
                "context.application_form": {
                  $ne: "17-8908"
                }
              },
              {
                [`${prefix}-type`]: "as_named"
              }
            ]
          }
        ]
      },
      max_length: 95,
      should_compile: party === "joint_owner",
      eim: has_eim ? {
        field_key: "policy-owner_2_other_income_retired",
        pipeline_association_label: "Policy"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-other_income_retired` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-other_income_home`,
      type: "free_text_field",
      label: "Income from other sources",
      display_if: {
        $and: [
          {
            $and: [
              {
                $and: [
                  {
                    [`${draft ? "draft-" : ""}policy-owner_kind`]: "person"
                  },
                  {
                    [`${draft ? "draft-" : ""}policy-joint_owner`]: "yes"
                  }
                ]
              },
              {
                [`${prefix}-employment_bucket`]: "home"
              }
            ]
          },
          {
            $or: [
              {
                "context.application_form": {
                  $ne: "17-8908"
                }
              },
              {
                [`${prefix}-type`]: "as_named"
              }
            ]
          }
        ]
      },
      max_length: 95,
      should_compile: party === "joint_owner",
      eim: has_eim ? {
        field_key: "policy-owner_2_other_income_home",
        pipeline_association_label: "Policy"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-other_income_home` }] : undefined,
      editable: is_client ? true : undefined
    }
  ].filter(({ should_compile }) => should_compile || should_compile === undefined);

  removeShouldCompile(fields);
  return applyDisplayIf(fields, display_if);
};
