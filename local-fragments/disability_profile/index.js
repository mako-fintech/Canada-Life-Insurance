/**
 * Disability insurance: occupation, duties, income and finances, overhead expense, buy/sell (17-8908 14.9, 14.12 to 14.46).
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
      id: `${prefix}-a8908_di_heading`,
      type: "form_paragraph",
      value: "Disability insurance: complete the following for the first insured.",
      display_if: {
        "context.application_form": "17-8908"
      }
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_di_purposes`,
      type: "checkbox_group",
      title: "Why are you applying for this disability insurance? Check all that apply:",
      options: [
        {
          value: "disability_income",
          label: "Disability income"
        },
        {
          value: "overhead_expense",
          label: "Overhead expense"
        },
        {
          value: "buy_sell",
          label: "Buy/sell"
        }
      ],
      required: required,
      errors: {
        field_required: "Required"
      },
      display_if: {
        "context.application_form": "17-8908"
      },
      eim: has_eim && !draft ? { pipeline_association_label: "Policy", field_key: "policy-a8908_di_purposes" } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-a8908_di_purposes` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_add_rider`,
      type: "radio_group",
      title: "Are you applying for the accidental death and dismemberment optional benefit rider?",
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
      display_if: {
        "context.application_form": "17-8908"
      },
      eim: has_eim ? {
        field_key: "policy-a8908_add_rider",
        pipeline_association_label: "Policy"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-a8908_add_rider` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_9_a`,
      type: "radio_group",
      title: "a) Is the group/complementer rider being applied for?",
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
      display_if: {
        "context.application_form": "17-8908"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_9_a` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_9_2`,
      type: "radio_group",
      title: "If yes, is the group coverage mandatory?",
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
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-a8908_14_9_a`]: "yes"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_9_2` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_9_b`,
      type: "radio_group",
      title: "b) If applying for the accidental death and dismemberment optional benefit rider, do you have any accidental death and dismemberment insurance in force or pending?",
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
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${draft ? "draft-" : ""}policy-a8908_add_rider`]: "yes"
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_9_b` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_9_b_details`,
      type: "free_text_field",
      label: "If yes, provide details including the amount in force and/or pending, and if the in force coverage is to be replaced",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-a8908_add_rider`]: "yes"
              },
              {
                [`${prefix}-a8908_14_9_b`]: "yes"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 84,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_9_b_details` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_occupation`,
      type: "free_text_field",
      label: "Occupation",
      required: required,
      errors: {
        field_required: "Required"
      },
      max_length: 95,
      display_if: {
        "context.application_form": "17-8908"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_occupation` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_duties_heading`,
      type: "form_paragraph",
      value: "Duties, percentage of time and description (the percentages total 100%)",
      style: "background: #D5E8F9; padding: 8px; border-radius: 4px; border-left: 3px solid #2D8DE2; margin-bottom: 12px; display: inline-block; font-weight: bold; font-size: 14px;",
      display_if: {
        "context.application_form": "17-8908"
      }
    },
    {
      id: `${prefix}-a8908_di_duty_admin_pct`,
      type: "number_field",
      label: "Administrative/office: percentage of time",
      min: 0,
      max: 100,
      errors: {
        invalid_value: "Enter a valid number"
      },
      display_if: {
        "context.application_form": "17-8908"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_duty_admin_pct` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_duty_admin`,
      type: "free_text_field",
      label: "Administrative/office: description",
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-a8908_di_duty_admin_pct`]: {
              $truthy: true
            }
          }
        ]
      },
      max_length: 75,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_duty_admin` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_duty_manual_pct`,
      type: "number_field",
      label: "Manual/physical: percentage of time",
      min: 0,
      max: 100,
      errors: {
        invalid_value: "Enter a valid number"
      },
      display_if: {
        "context.application_form": "17-8908"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_duty_manual_pct` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_duty_manual`,
      type: "free_text_field",
      label: "Manual/physical: description",
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-a8908_di_duty_manual_pct`]: {
              $truthy: true
            }
          }
        ]
      },
      max_length: 75,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_duty_manual` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_duty_supervision_pct`,
      type: "number_field",
      label: "Supervision: percentage of time",
      min: 0,
      max: 100,
      errors: {
        invalid_value: "Enter a valid number"
      },
      display_if: {
        "context.application_form": "17-8908"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_duty_supervision_pct` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_duty_supervision`,
      type: "free_text_field",
      label: "Supervision: description",
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-a8908_di_duty_supervision_pct`]: {
              $truthy: true
            }
          }
        ]
      },
      max_length: 75,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_duty_supervision` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_duty_sales_pct`,
      type: "number_field",
      label: "Sales: percentage of time",
      min: 0,
      max: 100,
      errors: {
        invalid_value: "Enter a valid number"
      },
      display_if: {
        "context.application_form": "17-8908"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_duty_sales_pct` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_duty_sales`,
      type: "free_text_field",
      label: "Sales: description",
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-a8908_di_duty_sales_pct`]: {
              $truthy: true
            }
          }
        ]
      },
      max_length: 75,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_duty_sales` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_duty_other_pct`,
      type: "number_field",
      label: "Other: percentage of time",
      min: 0,
      max: 100,
      errors: {
        invalid_value: "Enter a valid number"
      },
      display_if: {
        "context.application_form": "17-8908"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_duty_other_pct` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_duty_other`,
      type: "free_text_field",
      label: "Other: duties and description",
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-a8908_di_duty_other_pct`]: {
              $truthy: true
            }
          }
        ]
      },
      max_length: 75,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_duty_other` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_duties_validator`,
      type: "iframe_loader",
      src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
      height: "0px",
      input_mapping: {
        p1: `${prefix}-a8908_di_duty_admin_pct`,
        p2: `${prefix}-a8908_di_duty_manual_pct`,
        p3: `${prefix}-a8908_di_duty_supervision_pct`,
        p4: `${prefix}-a8908_di_duty_sales_pct`,
        p5: `${prefix}-a8908_di_duty_other_pct`
      },
      meta_data: {
        onRegistered: "inputData = inputData || {}; var k = ['p1', 'p2', 'p3', 'p4', 'p5']; var v = k.map(function (x) { var y = inputData[x]; return y === undefined || y === null || String(y).trim() === '' ? null : parseFloat(String(y)); }); var filled = v.filter(function (x) { return x !== null && !isNaN(x); }); if (filled.length === 0) { return true; } var t = filled.reduce(function (a, b) { return a + b; }, 0); return Math.abs(t - 100) < 0.001;",
        onUpdated: "inputData = inputData || {}; var k = ['p1', 'p2', 'p3', 'p4', 'p5']; var v = k.map(function (x) { var y = inputData[x]; return y === undefined || y === null || String(y).trim() === '' ? null : parseFloat(String(y)); }); var filled = v.filter(function (x) { return x !== null && !isNaN(x); }); if (filled.length === 0) { return true; } var t = filled.reduce(function (a, b) { return a + b; }, 0); return Math.abs(t - 100) < 0.001;"
      },
      required: required,
      errors: {
        field_required: "The percentages of time must total 100%."
      },
      display_if: {
        "context.application_form": "17-8908"
      }
    },
    {
      id: `${prefix}-a8908_di_years_with_employer`,
      type: "number_field",
      label: "How long have you been the owner of the entity or employed by this employer? Years",
      min: 0,
      required: required,
      errors: {
        invalid_value: "Enter a valid number",
        field_required: "Required"
      },
      display_if: {
        "context.application_form": "17-8908"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_years_with_employer` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_entity_nature`,
      type: "free_text_field",
      label: "What is the nature of the entity?",
      required: required,
      errors: {
        field_required: "Required"
      },
      max_length: 95,
      display_if: {
        "context.application_form": "17-8908"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_entity_nature` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_hours_per_week`,
      type: "number_field",
      label: "Number of hours worked per week",
      min: 0,
      max: 168,
      required: required,
      errors: {
        invalid_value: "Enter a valid number",
        field_required: "Required"
      },
      display_if: {
        "context.application_form": "17-8908"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_hours_per_week` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_weeks_per_year`,
      type: "number_field",
      label: "Number of weeks worked per year",
      min: 0,
      max: 52,
      required: required,
      errors: {
        invalid_value: "Enter a valid number",
        field_required: "Required"
      },
      display_if: {
        "context.application_form": "17-8908"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_weeks_per_year` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_home_pct`,
      type: "number_field",
      label: "What percentage of time is spent working in your home?",
      min: 0,
      max: 100,
      required: required,
      errors: {
        invalid_value: "Enter a valid number",
        field_required: "Required"
      },
      display_if: {
        "context.application_form": "17-8908"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_home_pct` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_18`,
      type: "radio_group",
      title: "Do you plan to change your employer or occupation?",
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
      display_if: {
        "context.application_form": "17-8908"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_18` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_18_details`,
      type: "free_text_field",
      label: "If yes, provide details",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-a8908_14_18`]: "yes"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 84,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_18_details` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_previous_employer`,
      type: "free_text_field",
      label: "Name of previous entity/employer",
      max_length: 95,
      display_if: {
        "context.application_form": "17-8908"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_previous_employer` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_previous_occupation`,
      type: "free_text_field",
      label: "Previous occupation",
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-a8908_di_previous_employer`]: {
              $truthy: true
            }
          }
        ]
      },
      max_length: 95,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_previous_occupation` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_20`,
      type: "radio_group",
      title: "Do you have any part-time or seasonal occupation?",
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
      display_if: {
        "context.application_form": "17-8908"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_20` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_20_details`,
      type: "free_text_field",
      label: "If yes, provide details",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-a8908_14_20`]: "yes"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 84,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_20_details` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_21`,
      type: "radio_group",
      title: "Are you covered by Employment Insurance (EI)?",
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
      display_if: {
        "context.application_form": "17-8908"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_21` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_22`,
      type: "radio_group",
      title: "Have you received EI benefits in the past 2 years ?",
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
      display_if: {
        "context.application_form": "17-8908"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_22` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_22_details`,
      type: "free_text_field",
      label: "If yes, provide details including dates",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-a8908_14_22`]: "yes"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 84,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_22_details` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_self_employed`,
      type: "radio_group",
      title: "If self-employed: type of entity",
      options: [
        {
          value: "sole_owner",
          label: "Sole owner"
        },
        {
          value: "partnership",
          label: "Partnership"
        },
        {
          value: "corporation",
          label: "Corporation"
        }
      ],
      display_if: {
        "context.application_form": "17-8908"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_self_employed` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_self_employed_ownership_pct`,
      type: "number_field",
      label: "Percentage of ownership in the entity",
      min: 0,
      max: 100,
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-a8908_di_self_employed`]: {
              $truthy: true
            }
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid number",
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_self_employed_ownership_pct` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_self_employed_full_time`,
      type: "number_field",
      label: "Number of full-time employees",
      min: 0,
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-a8908_di_self_employed`]: {
              $truthy: true
            }
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid number",
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_self_employed_full_time` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_self_employed_part_time`,
      type: "number_field",
      label: "Number of part-time employees",
      min: 0,
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-a8908_di_self_employed`]: {
              $truthy: true
            }
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid number",
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_self_employed_part_time` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_self_employed_year_established`,
      type: "number_field",
      label: "Year entity was established",
      min: 0,
      max: 2100,
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-a8908_di_self_employed`]: {
              $truthy: true
            }
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid number",
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_self_employed_year_established` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_self_employed_partners`,
      type: "number_field",
      label: "Number of partners/shareholders (including you)",
      min: 0,
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-a8908_di_self_employed`]: {
              $truthy: true
            }
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid number",
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_self_employed_partners` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_self_employed_supervised`,
      type: "number_field",
      label: "Number of employees directly supervised by you",
      min: 0,
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-a8908_di_self_employed`]: {
              $truthy: true
            }
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid number",
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_self_employed_supervised` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_details`,
      type: "multi_sub_form",
      title: "More details for the questions above",
      max: 9,
      button_text: "Add details",
      remove_text: "Remove",
      fields: [
        {
          id: "question_number",
          type: "free_text_field",
          label: "Question number",
          required: true,
          errors: {
            field_required: "Required"
          },
          max_length: 8
        },
        {
          id: "details",
          type: "free_text_field",
          label: "Details",
          required: true,
          errors: {
            field_required: "Required"
          },
          max_length: 81
        },
        {
          id: "question_number_10",
          type: "free_text_field",
          label: "Question number (10)",
          required: true,
          errors: {
            field_required: "Required"
          },
          max_length: 8
        },
        {
          id: "details_10",
          type: "free_text_field",
          label: "Details (10)",
          required: true,
          errors: {
            field_required: "Required"
          },
          max_length: 81
        },
        {
          id: "question_number_11",
          type: "free_text_field",
          label: "Question number (11)",
          required: true,
          errors: {
            field_required: "Required"
          },
          max_length: 8
        },
        {
          id: "details_11",
          type: "free_text_field",
          label: "Details (11)",
          required: true,
          errors: {
            field_required: "Required"
          },
          max_length: 81
        },
        {
          id: "question_number_12",
          type: "free_text_field",
          label: "Question number (12)",
          required: true,
          errors: {
            field_required: "Required"
          },
          max_length: 8
        },
        {
          id: "details_12",
          type: "free_text_field",
          label: "Details (12)",
          required: true,
          errors: {
            field_required: "Required"
          },
          max_length: 81
        }
      ],
      required: false,
      errors: {
        field_required: "Required"
      },
      display_if: {
        "context.application_form": "17-8908"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_details` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_status`,
      type: "checkbox_group",
      title: "a) What is your employment status? Check all that apply:",
      options: [
        {
          value: "employee",
          label: "Employee"
        },
        {
          value: "incorporated",
          label: "Incorporated business owner"
        },
        {
          value: "unincorporated",
          label: "Unincorporated business owner (sole proprietor or partner)"
        }
      ],
      required: required,
      errors: {
        field_required: "Required"
      },
      display_if: {
        "context.application_form": "17-8908"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_status` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_pay_type`,
      type: "radio_group",
      title: "Employee: check one",
      options: [
        {
          value: "salaried",
          label: "Salaried"
        },
        {
          value: "commissioned",
          label: "Commissioned"
        }
      ],
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-a8908_di_status.employee`]: "employee"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_pay_type` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_emp_salary_current`,
      type: "number_field",
      label: "Employee: salary before taxes (based on T4), current year (projected) ($)",
      min: 0,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-a8908_di_status.employee`]: "employee"
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid number"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_emp_salary_current` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_emp_salary_last`,
      type: "number_field",
      label: "Employee: salary before taxes, last year (actual) ($)",
      min: 0,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-a8908_di_status.employee`]: "employee"
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid number"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_emp_salary_last` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_emp_commissions_current`,
      type: "number_field",
      label: "Commissions (after business expenses and before taxes), current year (projected) ($)",
      min: 0,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-a8908_di_status.employee`]: "employee"
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid number"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_emp_commissions_current` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_emp_commissions_last`,
      type: "number_field",
      label: "Commissions, last year (actual) ($)",
      min: 0,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-a8908_di_status.employee`]: "employee"
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid number"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_emp_commissions_last` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_emp_other_specify`,
      type: "free_text_field",
      label: "Other taxable income or benefits (specify)",
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-a8908_di_status.employee`]: "employee"
          }
        ]
      },
      max_length: 40,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_emp_other_specify` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_emp_other_current`,
      type: "number_field",
      label: "Other taxable income or benefits, current year (projected) ($)",
      min: 0,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                [`${prefix}-a8908_di_status.employee`]: "employee"
              },
              {
                [`${prefix}-a8908_di_emp_other_specify`]: {
                  $truthy: true
                }
              }
            ]
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid number"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_emp_other_current` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_emp_other_last`,
      type: "number_field",
      label: "Other taxable income or benefits, last year (actual) ($)",
      min: 0,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                [`${prefix}-a8908_di_status.employee`]: "employee"
              },
              {
                [`${prefix}-a8908_di_emp_other_specify`]: {
                  $truthy: true
                }
              }
            ]
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid number"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_emp_other_last` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_inc_date`,
      type: "free_text_field",
      label: "Incorporated business owner: date of incorporation (month/year)",
      mask: "##/####",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-a8908_di_status.incorporated`]: "incorporated"
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid value",
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_inc_date` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_inc_salary_last`,
      type: "number_field",
      label: "Salary before taxes (based on T4), last year (actual) ($)",
      min: 0,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-a8908_di_status.incorporated`]: "incorporated"
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid number"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_inc_salary_last` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_inc_salary_previous`,
      type: "number_field",
      label: "Salary before taxes, previous year (actual) ($)",
      min: 0,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-a8908_di_status.incorporated`]: "incorporated"
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid number"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_inc_salary_previous` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_inc_profits_last`,
      type: "number_field",
      label: "Your share of pre-tax corporate profits, last year (actual) ($)",
      min: 0,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-a8908_di_status.incorporated`]: "incorporated"
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid number"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_inc_profits_last` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_inc_profits_previous`,
      type: "number_field",
      label: "Your share of pre-tax corporate profits, previous year (actual) ($)",
      min: 0,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-a8908_di_status.incorporated`]: "incorporated"
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid number"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_inc_profits_previous` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_inc_other_specify`,
      type: "free_text_field",
      label: "Other taxable income or benefits (specify)",
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-a8908_di_status.incorporated`]: "incorporated"
          }
        ]
      },
      max_length: 40,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_inc_other_specify` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_inc_other_last`,
      type: "number_field",
      label: "Other taxable income or benefits, last year (actual) ($)",
      min: 0,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                [`${prefix}-a8908_di_status.incorporated`]: "incorporated"
              },
              {
                [`${prefix}-a8908_di_inc_other_specify`]: {
                  $truthy: true
                }
              }
            ]
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid number"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_inc_other_last` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_inc_other_previous`,
      type: "number_field",
      label: "Other taxable income or benefits, previous year (actual) ($)",
      min: 0,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                [`${prefix}-a8908_di_status.incorporated`]: "incorporated"
              },
              {
                [`${prefix}-a8908_di_inc_other_specify`]: {
                  $truthy: true
                }
              }
            ]
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid number"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_inc_other_previous` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_inc_gross_last`,
      type: "number_field",
      label: "Gross revenue of business, last year (actual) ($)",
      min: 0,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-a8908_di_status.incorporated`]: "incorporated"
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid number"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_inc_gross_last` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_inc_gross_previous`,
      type: "number_field",
      label: "Gross revenue of business, previous year (actual) ($)",
      min: 0,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-a8908_di_status.incorporated`]: "incorporated"
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid number"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_inc_gross_previous` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_uninc_income_last`,
      type: "number_field",
      label: "Unincorporated business owner: your share of the business’ net income (after business expenses and before taxes), last year (actual) ($)",
      min: 0,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-a8908_di_status.unincorporated`]: "unincorporated"
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid number"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_uninc_income_last` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_uninc_income_previous`,
      type: "number_field",
      label: "Your share of the business’ net income, previous year (actual) ($)",
      min: 0,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-a8908_di_status.unincorporated`]: "unincorporated"
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid number"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_uninc_income_previous` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_uninc_gross_last`,
      type: "number_field",
      label: "Gross revenue of business, last year (actual) ($)",
      min: 0,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-a8908_di_status.unincorporated`]: "unincorporated"
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid number"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_uninc_gross_last` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_uninc_gross_previous`,
      type: "number_field",
      label: "Gross revenue of business, previous year (actual) ($)",
      min: 0,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-a8908_di_status.unincorporated`]: "unincorporated"
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid number"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_uninc_gross_previous` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_documentation`,
      type: "radio_group",
      title: "b) For the required financial documentation (see the DI illustration or Financial underwriting for disability insurance, form 46-9017):",
      options: [
        {
          value: "attached",
          label: "Documentation is attached to the application"
        },
        {
          value: "will_follow",
          label: "Documentation will follow"
        }
      ],
      required: required,
      errors: {
        field_required: "Required"
      },
      display_if: {
        "context.application_form": "17-8908"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_documentation` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_33`,
      type: "radio_group",
      title: "Does your unearned income (net annual income that will continue while disabled, e.g., investments, rent, royalties, pension, and similar sources) exceed $24,000/year or $2,000/month?",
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
      display_if: {
        "context.application_form": "17-8908"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_33` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_34`,
      type: "radio_group",
      title: "Does your net worth exceed $5 million?",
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
      display_if: {
        "context.application_form": "17-8908"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_34` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_35`,
      type: "radio_group",
      title: "Does the total amount of disability income insurance applied for and in force exceed $8,000/month?",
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
      display_if: {
        "context.application_form": "17-8908"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_35` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_1436_heading`,
      type: "form_paragraph",
      value: "Because you answered yes to a question above, complete the information below.",
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $or: [
              {
                [`${prefix}-a8908_14_33`]: "yes"
              },
              {
                [`${prefix}-a8908_14_34`]: "yes"
              },
              {
                [`${prefix}-a8908_14_35`]: "yes"
              }
            ]
          }
        ]
      }
    },
    {
      id: `${prefix}-a8908_di_cash`,
      type: "number_field",
      label: "Assets: cash ($)",
      min: 0,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $or: [
              {
                [`${prefix}-a8908_14_33`]: "yes"
              },
              {
                [`${prefix}-a8908_14_34`]: "yes"
              },
              {
                [`${prefix}-a8908_14_35`]: "yes"
              }
            ]
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid number"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_cash` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_re_principal`,
      type: "number_field",
      label: "Real estate: principal residence ($)",
      min: 0,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $or: [
              {
                [`${prefix}-a8908_14_33`]: "yes"
              },
              {
                [`${prefix}-a8908_14_34`]: "yes"
              },
              {
                [`${prefix}-a8908_14_35`]: "yes"
              }
            ]
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid number"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_re_principal` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_re_other`,
      type: "number_field",
      label: "Real estate: other ($)",
      min: 0,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $or: [
              {
                [`${prefix}-a8908_14_33`]: "yes"
              },
              {
                [`${prefix}-a8908_14_34`]: "yes"
              },
              {
                [`${prefix}-a8908_14_35`]: "yes"
              }
            ]
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid number"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_re_other` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_business_equity`,
      type: "number_field",
      label: "Business equity ($)",
      min: 0,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $or: [
              {
                [`${prefix}-a8908_14_33`]: "yes"
              },
              {
                [`${prefix}-a8908_14_34`]: "yes"
              },
              {
                [`${prefix}-a8908_14_35`]: "yes"
              }
            ]
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid number"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_business_equity` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_business_investment`,
      type: "number_field",
      label: "Business(es) considered as investment(s) ($)",
      min: 0,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $or: [
              {
                [`${prefix}-a8908_14_33`]: "yes"
              },
              {
                [`${prefix}-a8908_14_34`]: "yes"
              },
              {
                [`${prefix}-a8908_14_35`]: "yes"
              }
            ]
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid number"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_business_investment` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_stocks_bonds`,
      type: "number_field",
      label: "Stocks and bonds ($)",
      min: 0,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $or: [
              {
                [`${prefix}-a8908_14_33`]: "yes"
              },
              {
                [`${prefix}-a8908_14_34`]: "yes"
              },
              {
                [`${prefix}-a8908_14_35`]: "yes"
              }
            ]
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid number"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_stocks_bonds` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_personal`,
      type: "number_field",
      label: "Personal ($)",
      min: 0,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $or: [
              {
                [`${prefix}-a8908_14_33`]: "yes"
              },
              {
                [`${prefix}-a8908_14_34`]: "yes"
              },
              {
                [`${prefix}-a8908_14_35`]: "yes"
              }
            ]
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid number"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_personal` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_other_assets_specify`,
      type: "free_text_field",
      label: "Other assets (specify)",
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $or: [
              {
                [`${prefix}-a8908_14_33`]: "yes"
              },
              {
                [`${prefix}-a8908_14_34`]: "yes"
              },
              {
                [`${prefix}-a8908_14_35`]: "yes"
              }
            ]
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_other_assets_specify` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_other_assets`,
      type: "number_field",
      label: "Other assets ($)",
      min: 0,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $or: [
              {
                [`${prefix}-a8908_14_33`]: "yes"
              },
              {
                [`${prefix}-a8908_14_34`]: "yes"
              },
              {
                [`${prefix}-a8908_14_35`]: "yes"
              }
            ]
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid number"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_other_assets` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_mortgage_principal`,
      type: "number_field",
      label: "Liabilities: mortgages, principal residence ($)",
      min: 0,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $or: [
              {
                [`${prefix}-a8908_14_33`]: "yes"
              },
              {
                [`${prefix}-a8908_14_34`]: "yes"
              },
              {
                [`${prefix}-a8908_14_35`]: "yes"
              }
            ]
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid number"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_mortgage_principal` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_mortgage_other`,
      type: "number_field",
      label: "Mortgages: other ($)",
      min: 0,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $or: [
              {
                [`${prefix}-a8908_14_33`]: "yes"
              },
              {
                [`${prefix}-a8908_14_34`]: "yes"
              },
              {
                [`${prefix}-a8908_14_35`]: "yes"
              }
            ]
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid number"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_mortgage_other` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_loans`,
      type: "number_field",
      label: "Loans ($)",
      min: 0,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $or: [
              {
                [`${prefix}-a8908_14_33`]: "yes"
              },
              {
                [`${prefix}-a8908_14_34`]: "yes"
              },
              {
                [`${prefix}-a8908_14_35`]: "yes"
              }
            ]
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid number"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_loans` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_other_liab_1_specify`,
      type: "free_text_field",
      label: "Other liabilities (1): specify",
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $or: [
              {
                [`${prefix}-a8908_14_33`]: "yes"
              },
              {
                [`${prefix}-a8908_14_34`]: "yes"
              },
              {
                [`${prefix}-a8908_14_35`]: "yes"
              }
            ]
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_other_liab_1_specify` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_other_liab_1`,
      type: "number_field",
      label: "Other liabilities (1) ($)",
      min: 0,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $or: [
              {
                [`${prefix}-a8908_14_33`]: "yes"
              },
              {
                [`${prefix}-a8908_14_34`]: "yes"
              },
              {
                [`${prefix}-a8908_14_35`]: "yes"
              }
            ]
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid number"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_other_liab_1` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_other_liab_2_specify`,
      type: "free_text_field",
      label: "Other liabilities (2): specify",
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $or: [
              {
                [`${prefix}-a8908_14_33`]: "yes"
              },
              {
                [`${prefix}-a8908_14_34`]: "yes"
              },
              {
                [`${prefix}-a8908_14_35`]: "yes"
              }
            ]
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_other_liab_2_specify` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_other_liab_2`,
      type: "number_field",
      label: "Other liabilities (2) ($)",
      min: 0,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $or: [
              {
                [`${prefix}-a8908_14_33`]: "yes"
              },
              {
                [`${prefix}-a8908_14_34`]: "yes"
              },
              {
                [`${prefix}-a8908_14_35`]: "yes"
              }
            ]
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid number"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_other_liab_2` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_other_liab_3_specify`,
      type: "free_text_field",
      label: "Other liabilities (3): specify",
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $or: [
              {
                [`${prefix}-a8908_14_33`]: "yes"
              },
              {
                [`${prefix}-a8908_14_34`]: "yes"
              },
              {
                [`${prefix}-a8908_14_35`]: "yes"
              }
            ]
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_other_liab_3_specify` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_other_liab_3`,
      type: "number_field",
      label: "Other liabilities (3) ($)",
      min: 0,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $or: [
              {
                [`${prefix}-a8908_14_33`]: "yes"
              },
              {
                [`${prefix}-a8908_14_34`]: "yes"
              },
              {
                [`${prefix}-a8908_14_35`]: "yes"
              }
            ]
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid number"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_other_liab_3` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_dividends_ytd`,
      type: "number_field",
      label: "Unearned income: dividend and interest income, year-to-date ($)",
      min: 0,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $or: [
              {
                [`${prefix}-a8908_14_33`]: "yes"
              },
              {
                [`${prefix}-a8908_14_34`]: "yes"
              },
              {
                [`${prefix}-a8908_14_35`]: "yes"
              }
            ]
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid number"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_dividends_ytd` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_dividends_last`,
      type: "number_field",
      label: "Dividend and interest income, last year ($)",
      min: 0,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $or: [
              {
                [`${prefix}-a8908_14_33`]: "yes"
              },
              {
                [`${prefix}-a8908_14_34`]: "yes"
              },
              {
                [`${prefix}-a8908_14_35`]: "yes"
              }
            ]
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid number"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_dividends_last` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_re_income_ytd`,
      type: "number_field",
      label: "Real estate income (net after mortgages and expenses), year-to-date ($)",
      min: 0,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $or: [
              {
                [`${prefix}-a8908_14_33`]: "yes"
              },
              {
                [`${prefix}-a8908_14_34`]: "yes"
              },
              {
                [`${prefix}-a8908_14_35`]: "yes"
              }
            ]
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid number"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_re_income_ytd` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_re_income_last`,
      type: "number_field",
      label: "Real estate income, last year ($)",
      min: 0,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $or: [
              {
                [`${prefix}-a8908_14_33`]: "yes"
              },
              {
                [`${prefix}-a8908_14_34`]: "yes"
              },
              {
                [`${prefix}-a8908_14_35`]: "yes"
              }
            ]
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid number"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_re_income_last` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_business_income_ytd`,
      type: "number_field",
      label: "Income from business(es) considered as investments, year-to-date ($)",
      min: 0,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $or: [
              {
                [`${prefix}-a8908_14_33`]: "yes"
              },
              {
                [`${prefix}-a8908_14_34`]: "yes"
              },
              {
                [`${prefix}-a8908_14_35`]: "yes"
              }
            ]
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid number"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_business_income_ytd` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_business_income_last`,
      type: "number_field",
      label: "Income from business(es), last year ($)",
      min: 0,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $or: [
              {
                [`${prefix}-a8908_14_33`]: "yes"
              },
              {
                [`${prefix}-a8908_14_34`]: "yes"
              },
              {
                [`${prefix}-a8908_14_35`]: "yes"
              }
            ]
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid number"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_business_income_last` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_other_unearned_specify`,
      type: "free_text_field",
      label: "Other taxable income or benefits (specify)",
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $or: [
              {
                [`${prefix}-a8908_14_33`]: "yes"
              },
              {
                [`${prefix}-a8908_14_34`]: "yes"
              },
              {
                [`${prefix}-a8908_14_35`]: "yes"
              }
            ]
          }
        ]
      },
      max_length: 43,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_other_unearned_specify` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_other_unearned_ytd`,
      type: "number_field",
      label: "Other taxable income or benefits, year-to-date ($)",
      min: 0,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $or: [
              {
                [`${prefix}-a8908_14_33`]: "yes"
              },
              {
                [`${prefix}-a8908_14_34`]: "yes"
              },
              {
                [`${prefix}-a8908_14_35`]: "yes"
              }
            ]
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid number"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_other_unearned_ytd` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_other_unearned_last`,
      type: "number_field",
      label: "Other taxable income or benefits, last year ($)",
      min: 0,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $or: [
              {
                [`${prefix}-a8908_14_33`]: "yes"
              },
              {
                [`${prefix}-a8908_14_34`]: "yes"
              },
              {
                [`${prefix}-a8908_14_35`]: "yes"
              }
            ]
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid number"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_other_unearned_last` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_1436_totals_ifl`,
      type: "iframe_loader",
      src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
      height: "0px",
      input_mapping: {
        a1: `${prefix}-a8908_di_cash`,
        a2: `${prefix}-a8908_di_re_principal`,
        a3: `${prefix}-a8908_di_re_other`,
        a4: `${prefix}-a8908_di_business_equity`,
        a5: `${prefix}-a8908_di_business_investment`,
        a6: `${prefix}-a8908_di_stocks_bonds`,
        a7: `${prefix}-a8908_di_personal`,
        a8: `${prefix}-a8908_di_other_assets`,
        l1: `${prefix}-a8908_di_mortgage_principal`,
        l2: `${prefix}-a8908_di_mortgage_other`,
        l3: `${prefix}-a8908_di_loans`,
        l4: `${prefix}-a8908_di_other_liab_1`,
        l5: `${prefix}-a8908_di_other_liab_2`,
        l6: `${prefix}-a8908_di_other_liab_3`,
        u1: `${prefix}-a8908_di_dividends_ytd`,
        u2: `${prefix}-a8908_di_dividends_last`,
        u3: `${prefix}-a8908_di_re_income_ytd`,
        u4: `${prefix}-a8908_di_re_income_last`,
        u5: `${prefix}-a8908_di_business_income_ytd`,
        u6: `${prefix}-a8908_di_business_income_last`,
        u7: `${prefix}-a8908_di_other_unearned_ytd`,
        u8: `${prefix}-a8908_di_other_unearned_last`
      },
      meta_data: {
        onRegistered: "inputData = inputData || {}; function n(v) { var x = parseFloat(String(v === undefined || v === null ? '' : v).replace(/[^0-9.\\-]/g, '')); return isNaN(x) ? 0 : x; } function has(v) { return v !== undefined && v !== null && String(v).trim() !== ''; } function f(x) { var s = String(Math.round(x * 100) / 100); var p = s.split('.'); p[0] = p[0].replace(/\\B(?=(\\d{3})+(?!\\d))/g, ','); return p.join('.'); } function sum(keys) { return keys.reduce(function (s, k) { return s + n(inputData[k]); }, 0); } function any(keys) { return keys.some(function (k) { return has(inputData[k]); }); } var A = ['a1', 'a2', 'a3', 'a4', 'a5', 'a6', 'a7', 'a8'], L = ['l1', 'l2', 'l3', 'l4', 'l5', 'l6'], UY = ['u1', 'u3', 'u5', 'u7'], UL = ['u2', 'u4', 'u6', 'u8']; var o = {}; if (any(A)) { o.total_assets = f(sum(A)); } if (any(L)) { o.total_liabilities = f(sum(L)); } if (any(A) || any(L)) { o.net_worth = f(sum(A) - sum(L)); } if (any(UY)) { o.unearned_ytd = f(sum(UY)); } if (any(UL)) { o.unearned_last = f(sum(UL)); } return o;",
        onUpdated: "inputData = inputData || {}; function n(v) { var x = parseFloat(String(v === undefined || v === null ? '' : v).replace(/[^0-9.\\-]/g, '')); return isNaN(x) ? 0 : x; } function has(v) { return v !== undefined && v !== null && String(v).trim() !== ''; } function f(x) { var s = String(Math.round(x * 100) / 100); var p = s.split('.'); p[0] = p[0].replace(/\\B(?=(\\d{3})+(?!\\d))/g, ','); return p.join('.'); } function sum(keys) { return keys.reduce(function (s, k) { return s + n(inputData[k]); }, 0); } function any(keys) { return keys.some(function (k) { return has(inputData[k]); }); } var A = ['a1', 'a2', 'a3', 'a4', 'a5', 'a6', 'a7', 'a8'], L = ['l1', 'l2', 'l3', 'l4', 'l5', 'l6'], UY = ['u1', 'u3', 'u5', 'u7'], UL = ['u2', 'u4', 'u6', 'u8']; var o = {}; if (any(A)) { o.total_assets = f(sum(A)); } if (any(L)) { o.total_liabilities = f(sum(L)); } if (any(A) || any(L)) { o.net_worth = f(sum(A) - sum(L)); } if (any(UY)) { o.unearned_ytd = f(sum(UY)); } if (any(UL)) { o.unearned_last = f(sum(UL)); } return o;"
      },
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $or: [
              {
                [`${prefix}-a8908_14_33`]: "yes"
              },
              {
                [`${prefix}-a8908_14_34`]: "yes"
              },
              {
                [`${prefix}-a8908_14_35`]: "yes"
              }
            ]
          }
        ]
      }
    },
    {
      id: `${prefix}-a8908_di_oe_qualifications`,
      type: "long_form_free_text_field",
      label: "Outline in detail any special technical qualifications and skills the proposed insured provides, and why these are of such a nature that the entity could not be properly maintained in the event of disability",
      required: required,
      errors: {
        field_required: "Required"
      },
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${draft ? "draft-" : ""}policy-a8908_di_purposes.overhead_expense`]: "overhead_expense"
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_oe_qualifications` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_oe_established`,
      type: "free_text_field",
      label: "Date entity established (month/year)",
      mask: "##/####",
      required: required,
      errors: {
        invalid_value: "Enter a valid value",
        field_required: "Required"
      },
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${draft ? "draft-" : ""}policy-a8908_di_purposes.overhead_expense`]: "overhead_expense"
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_oe_established` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_39`,
      type: "radio_group",
      title: "Do you share your office facilities?",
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
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${draft ? "draft-" : ""}policy-a8908_di_purposes.overhead_expense`]: "overhead_expense"
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_39` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_39_details`,
      type: "free_text_field",
      label: "If yes, provide details (use of equipment, staff, etc.)",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-a8908_di_purposes.overhead_expense`]: "overhead_expense"
              },
              {
                [`${prefix}-a8908_14_39`]: "yes"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 75,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_39_details` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_oe_personal_pct`,
      type: "number_field",
      label: "What percentage of office expenses are you personally responsible for?",
      min: 0,
      max: 100,
      required: required,
      errors: {
        invalid_value: "Enter a valid number",
        field_required: "Required"
      },
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${draft ? "draft-" : ""}policy-a8908_di_purposes.overhead_expense`]: "overhead_expense"
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_oe_personal_pct` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_oe_home_note`,
      type: "form_note",
      value: "If your office is located in the home, expenses i) to l), plus any other expenses related to the home, aren’t eligible.",
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${draft ? "draft-" : ""}policy-a8908_di_purposes.overhead_expense`]: "overhead_expense"
          }
        ]
      }
    },
    {
      id: `${prefix}-a8908_di_oe_1441_heading`,
      type: "form_paragraph",
      value: "List your share of the average monthly expenses incurred in the operation of your office or entity ($ per month)",
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${draft ? "draft-" : ""}policy-a8908_di_purposes.overhead_expense`]: "overhead_expense"
          }
        ]
      }
    },
    {
      id: `${prefix}-a8908_di_oe_salaries`,
      type: "number_field",
      label: "a) Salaries and benefits: salaries of support employees only, whose duties or technical skills don’t generate income for the entity (not your own or any member of your profession)",
      min: 0,
      errors: {
        invalid_value: "Enter a valid number"
      },
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${draft ? "draft-" : ""}policy-a8908_di_purposes.overhead_expense`]: "overhead_expense"
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_oe_salaries` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_oe_staff`,
      type: "multi_sub_form",
      title: "Employees whose salaries are being insured",
      max: 4,
      button_text: "Add an employee",
      remove_text: "Remove",
      fields: [
        {
          id: "name",
          type: "free_text_field",
          label: "Name",
          required: true,
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "duties",
          type: "free_text_field",
          label: "Duties",
          required: true,
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "monthly_salary",
          type: "number_field",
          label: "Monthly salary ($)",
          min: 0,
          required: true,
          errors: {
            invalid_value: "Enter a valid number",
            field_required: "Required"
          }
        }
      ],
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${draft ? "draft-" : ""}policy-a8908_di_purposes.overhead_expense`]: "overhead_expense"
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_oe_staff` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_oe_telephone`,
      type: "number_field",
      label: "b) Telephone, communication services (excluding long distance charges)",
      min: 0,
      errors: {
        invalid_value: "Enter a valid number"
      },
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${draft ? "draft-" : ""}policy-a8908_di_purposes.overhead_expense`]: "overhead_expense"
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_oe_telephone` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_oe_taxes`,
      type: "number_field",
      label: "c) Other taxes: business, payroll",
      min: 0,
      errors: {
        invalid_value: "Enter a valid number"
      },
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${draft ? "draft-" : ""}policy-a8908_di_purposes.overhead_expense`]: "overhead_expense"
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_oe_taxes` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_oe_leasing`,
      type: "number_field",
      label: "d) Leasing costs for furniture or equipment",
      min: 0,
      errors: {
        invalid_value: "Enter a valid number"
      },
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${draft ? "draft-" : ""}policy-a8908_di_purposes.overhead_expense`]: "overhead_expense"
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_oe_leasing` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_oe_equipment_interest`,
      type: "number_field",
      label: "e) If furniture or equipment is owned: interest plus the greater of scheduled depreciation or scheduled loan principal payment",
      min: 0,
      errors: {
        invalid_value: "Enter a valid number"
      },
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${draft ? "draft-" : ""}policy-a8908_di_purposes.overhead_expense`]: "overhead_expense"
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_oe_equipment_interest` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_oe_accounting_legal`,
      type: "number_field",
      label: "f) Accounting and legal services",
      min: 0,
      errors: {
        invalid_value: "Enter a valid number"
      },
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${draft ? "draft-" : ""}policy-a8908_di_purposes.overhead_expense`]: "overhead_expense"
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_oe_accounting_legal` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_oe_membership`,
      type: "number_field",
      label: "g) Membership fees",
      min: 0,
      errors: {
        invalid_value: "Enter a valid number"
      },
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${draft ? "draft-" : ""}policy-a8908_di_purposes.overhead_expense`]: "overhead_expense"
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_oe_membership` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_oe_business_insurance`,
      type: "number_field",
      label: "h) Business insurance premium",
      min: 0,
      errors: {
        invalid_value: "Enter a valid number"
      },
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${draft ? "draft-" : ""}policy-a8908_di_purposes.overhead_expense`]: "overhead_expense"
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_oe_business_insurance` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_oe_utilities`,
      type: "number_field",
      label: "i) Utilities: electricity, heat, water",
      min: 0,
      errors: {
        invalid_value: "Enter a valid number"
      },
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${draft ? "draft-" : ""}policy-a8908_di_purposes.overhead_expense`]: "overhead_expense"
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_oe_utilities` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_oe_property_tax`,
      type: "number_field",
      label: "j) Property tax",
      min: 0,
      errors: {
        invalid_value: "Enter a valid number"
      },
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${draft ? "draft-" : ""}policy-a8908_di_purposes.overhead_expense`]: "overhead_expense"
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_oe_property_tax` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_oe_rent`,
      type: "number_field",
      label: "k) Rent",
      min: 0,
      errors: {
        invalid_value: "Enter a valid number"
      },
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${draft ? "draft-" : ""}policy-a8908_di_purposes.overhead_expense`]: "overhead_expense"
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_oe_rent` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_oe_premises_interest`,
      type: "number_field",
      label: "l) If premises are owned: mortgage interest plus the greater of scheduled depreciation or scheduled mortgage principal payment (only the portion used for your office or entity)",
      min: 0,
      errors: {
        invalid_value: "Enter a valid number"
      },
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${draft ? "draft-" : ""}policy-a8908_di_purposes.overhead_expense`]: "overhead_expense"
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_oe_premises_interest` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_oe_other_1`,
      type: "free_text_field",
      label: "m) Other fixed monthly expense 1 (itemize if greater than 10% of the total)",
      max_length: 69,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${draft ? "draft-" : ""}policy-a8908_di_purposes.overhead_expense`]: "overhead_expense"
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_oe_other_1` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_oe_other_1_amount`,
      type: "number_field",
      label: "Other fixed monthly expense 1 ($)",
      min: 0,
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-a8908_di_purposes.overhead_expense`]: "overhead_expense"
              },
              {
                [`${prefix}-a8908_di_oe_other_1`]: {
                  $truthy: true
                }
              }
            ]
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid number",
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_oe_other_1_amount` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_oe_other_2`,
      type: "free_text_field",
      label: "m) Other fixed monthly expense 2 (itemize if greater than 10% of the total)",
      max_length: 69,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${draft ? "draft-" : ""}policy-a8908_di_purposes.overhead_expense`]: "overhead_expense"
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_oe_other_2` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_oe_other_2_amount`,
      type: "number_field",
      label: "Other fixed monthly expense 2 ($)",
      min: 0,
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-a8908_di_purposes.overhead_expense`]: "overhead_expense"
              },
              {
                [`${prefix}-a8908_di_oe_other_2`]: {
                  $truthy: true
                }
              }
            ]
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid number",
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_oe_other_2_amount` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_oe_other_3`,
      type: "free_text_field",
      label: "m) Other fixed monthly expense 3 (itemize if greater than 10% of the total)",
      max_length: 69,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${draft ? "draft-" : ""}policy-a8908_di_purposes.overhead_expense`]: "overhead_expense"
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_oe_other_3` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_oe_other_3_amount`,
      type: "number_field",
      label: "Other fixed monthly expense 3 ($)",
      min: 0,
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-a8908_di_purposes.overhead_expense`]: "overhead_expense"
              },
              {
                [`${prefix}-a8908_di_oe_other_3`]: {
                  $truthy: true
                }
              }
            ]
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid number",
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_oe_other_3_amount` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_di_oe_total_ifl`,
      type: "iframe_loader",
      src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
      height: "0px",
      input_mapping: {
        a: `${prefix}-a8908_di_oe_salaries`,
        b: `${prefix}-a8908_di_oe_telephone`,
        c: `${prefix}-a8908_di_oe_taxes`,
        d: `${prefix}-a8908_di_oe_leasing`,
        e: `${prefix}-a8908_di_oe_equipment_interest`,
        f: `${prefix}-a8908_di_oe_accounting_legal`,
        g: `${prefix}-a8908_di_oe_membership`,
        h: `${prefix}-a8908_di_oe_business_insurance`,
        i: `${prefix}-a8908_di_oe_utilities`,
        j: `${prefix}-a8908_di_oe_property_tax`,
        k: `${prefix}-a8908_di_oe_rent`,
        l: `${prefix}-a8908_di_oe_premises_interest`,
        m1: `${prefix}-a8908_di_oe_other_1_amount`,
        m2: `${prefix}-a8908_di_oe_other_2_amount`,
        m3: `${prefix}-a8908_di_oe_other_3_amount`
      },
      meta_data: {
        onRegistered: "inputData = inputData || {}; function n(v) { var x = parseFloat(String(v === undefined || v === null ? '' : v).replace(/[^0-9.\\-]/g, '')); return isNaN(x) ? 0 : x; } function has(v) { return v !== undefined && v !== null && String(v).trim() !== ''; } function f(x) { var s = String(Math.round(x * 100) / 100); var p = s.split('.'); p[0] = p[0].replace(/\\B(?=(\\d{3})+(?!\\d))/g, ','); return p.join('.'); } function sum(keys) { return keys.reduce(function (s, k) { return s + n(inputData[k]); }, 0); } function any(keys) { return keys.some(function (k) { return has(inputData[k]); }); } var K = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm1', 'm2', 'm3']; return any(K) ? {total: f(sum(K))} : {};",
        onUpdated: "inputData = inputData || {}; function n(v) { var x = parseFloat(String(v === undefined || v === null ? '' : v).replace(/[^0-9.\\-]/g, '')); return isNaN(x) ? 0 : x; } function has(v) { return v !== undefined && v !== null && String(v).trim() !== ''; } function f(x) { var s = String(Math.round(x * 100) / 100); var p = s.split('.'); p[0] = p[0].replace(/\\B(?=(\\d{3})+(?!\\d))/g, ','); return p.join('.'); } function sum(keys) { return keys.reduce(function (s, k) { return s + n(inputData[k]); }, 0); } function any(keys) { return keys.some(function (k) { return has(inputData[k]); }); } var K = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm1', 'm2', 'm3']; return any(K) ? {total: f(sum(K))} : {};"
      },
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${draft ? "draft-" : ""}policy-a8908_di_purposes.overhead_expense`]: "overhead_expense"
          }
        ]
      }
    },
    {
      id: `${prefix}-a8908_di_bs_partners`,
      type: "multi_sub_form",
      title: "Names of all partners/shareholders",
      max: 4,
      button_text: "Add a partner/shareholder",
      remove_text: "Remove",
      fields: [
        {
          id: "name",
          type: "free_text_field",
          label: "Name",
          required: required,
          errors: {
            field_required: "Required"
          },
          max_length: 69
        },
        {
          id: "ownership_pct",
          type: "number_field",
          label: "% ownership",
          min: 0,
          max: 100,
          required: required,
          errors: {
            invalid_value: "Enter a valid number",
            field_required: "Required"
          }
        }
      ],
      required: required,
      errors: {
        field_required: "Required",
        generic_error: "Check the rows above"
      },
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${draft ? "draft-" : ""}policy-a8908_di_purposes.buy_sell`]: "buy_sell"
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_di_bs_partners` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_43`,
      type: "radio_group",
      title: "Are all partners/shareholders presently insured or being insured for buy/sell purposes?",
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
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${draft ? "draft-" : ""}policy-a8908_di_purposes.buy_sell`]: "buy_sell"
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_43` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_43_if_no`,
      type: "free_text_field",
      label: "If no, provide reasons and percentage of ownership",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-a8908_di_purposes.buy_sell`]: "buy_sell"
              },
              {
                [`${prefix}-a8908_14_43`]: "no"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 75,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_43_if_no` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_44`,
      type: "radio_group",
      title: "Is there life insurance in force or applied for on the proposed insured to fund a buy/sell agreement?",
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
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${draft ? "draft-" : ""}policy-a8908_di_purposes.buy_sell`]: "buy_sell"
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_44` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_44_details`,
      type: "free_text_field",
      label: "If yes, provide details",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-a8908_di_purposes.buy_sell`]: "buy_sell"
              },
              {
                [`${prefix}-a8908_14_44`]: "yes"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 75,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_44_details` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_45`,
      type: "radio_group",
      title: "Is the proposed insured working a minimum of 30 hours per week in the business being insured?",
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
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${draft ? "draft-" : ""}policy-a8908_di_purposes.buy_sell`]: "buy_sell"
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_45` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_45_if_no`,
      type: "free_text_field",
      label: "If no, provide details",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-a8908_di_purposes.buy_sell`]: "buy_sell"
              },
              {
                [`${prefix}-a8908_14_45`]: "no"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 75,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_45_if_no` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_46`,
      type: "radio_group",
      title: "Is the proposed insured aware of the need to have in place a legally enforceable disability buy/sell agreement that coincides with the provisions of the buy/sell insurance and that insurance benefits will be paid only if such an agreement is in place at time of claim?",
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
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${draft ? "draft-" : ""}policy-a8908_di_purposes.buy_sell`]: "buy_sell"
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_46` }] : undefined,
      editable: is_client ? true : undefined
    }
  ].filter(({ should_compile }) => should_compile || should_compile === undefined);

  removeShouldCompile(fields);
  return applyDisplayIf(fields, display_if);
};
