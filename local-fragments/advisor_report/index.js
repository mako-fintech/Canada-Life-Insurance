/**
 * The advisor's report (17-8921 section 16 report questions, 17-8908 section 21).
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
      id: "advisor-report_heading",
      type: "form_paragraph",
      value: "Advisor’s report. The Advisor’s report does not form part of the application.",
      display_if: {
        "context.application_form": "17-8921"
      }
    },
    {
      id: "advisor-related_ownership",
      type: "radio_group",
      title: "Will this policy be owned by the advisor, or a person or organization related to the advisor?",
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-advisor-related_ownership` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: "advisor-a8908_wlrp",
      type: "radio_group",
      title: "a) Is the insurance applied for intended to form part of a wage loss replacement plan arrangement?",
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
            "context.coverage.disability": "disability"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-advisor-a8908_wlrp` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: "advisor-a8908_wlrp_reviewed",
      type: "radio_group",
      title: "If yes, did you review the Wage loss replacement plan rider acknowledgement and agreement with the insured?",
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
            $and: [
              {
                "context.coverage.disability": "disability"
              },
              {
                "advisor-a8908_wlrp": "yes"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-advisor-a8908_wlrp_reviewed` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: "advisor-a8908_group_other",
      type: "radio_group",
      title: "b) Is the insurance applied for intended to form part of a group other than a wage loss replacement plan?",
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-advisor-a8908_group_other` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: "advisor-a8908_group_policies",
      type: "multi_sub_form",
      title: "Other policies or applications associated with the group",
      max: 6,
      button_text: "Add a policy",
      remove_text: "Remove",
      fields: [
        {
          id: "insured_name",
          type: "name_field",
          title: "Name of insured",
          label: {
            first_name: "First name",
            last_name: "Last name"
          },
          required: required,
          errors: {
            first_name_required: "Required",
            last_name_required: "Required",
            field_required: "Required"
          }
        },
        {
          id: "birthdate",
          type: "date_field",
          label: "Date of birth",
          required: required,
          errors: {
            invalid_value: "Enter a valid date",
            field_required: "Required"
          }
        },
        {
          id: "application_number",
          type: "free_text_field",
          label: "Application or policy number",
          max_length: 23
        }
      ],
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            "advisor-a8908_group_other": "yes"
          }
        ]
      },
      errors: {
        field_required: "Required",
        generic_error: "Check the rows above"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-advisor-a8908_group_policies` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: "advisor-needs_assessment",
      type: "checkbox_group",
      title: "How did you assess the client’s insurance needs? Check all that apply:",
      options: [
        {
          value: "product_idea",
          label: "The client had an idea about the product they wanted, you reviewed their needs and objectives and documented any additional information before recommending the product."
        },
        {
          value: "financial_review",
          label: "You asked the owner about their financial situation and existing insurance coverage and got a good sense of their objectives, needs and priorities."
        },
        {
          value: "formal_review",
          label: "You conducted a formal review or took the client through a formal needs assessment, following which you made a recommendation."
        },
        {
          value: "strategy",
          label: "Your recommendation was based on a specific strategy, such as Protecting your estate."
        },
        {
          value: "other",
          label: "Other, provide details:"
        }
      ],
      required: required,
      errors: {
        field_required: "Required"
      },
      display_if: {
        "context.application_form": "17-8921"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-advisor-needs_assessment` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: "advisor-needs_assessment_other",
      type: "long_form_free_text_field",
      label: "Other, provide details",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            "advisor-needs_assessment.other": "other"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-advisor-needs_assessment_other` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: "advisor-confirmations",
      type: "checkbox_group",
      title: "Confirmations",
      options: [
        {
          value: "needs_assessment_on_file",
          label: "You confirm you have the needs assessment on file."
        },
        {
          value: "disclosure_given",
          label: "You confirm that you have given your client an advisor disclosure document which states: the companies you represent; that you will be compensated for the sale of life and health insurance products and may receive compensation in the form of bonus, conferences or other incentives; and any actual or potential conflicts of interest you may have with respect to this transaction."
        }
      ],
      custom_validations: {
        both_confirmed: {
          $and: [
            {
              "advisor-confirmations.needs_assessment_on_file": "needs_assessment_on_file"
            },
            {
              "advisor-confirmations.disclosure_given": "disclosure_given"
            }
          ]
        }
      },
      required: required,
      errors: {
        field_required: "Required",
        both_confirmed: "Confirm both statements"
      },
      display_if: {
        "context.application_form": "17-8921"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-advisor-confirmations` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: "advisor-additional_pages",
      type: "radio_group",
      title: "Are you attaching additional pages to this application?",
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
        "context.application_form": "17-8921"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-advisor-additional_pages` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: "advisor-additional_pages_list",
      type: "long_form_free_text_field",
      label: "If yes, list items below (for example, special instructions on beneficiaries). Attach them to the application outside this workflow.",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            "advisor-additional_pages": "yes"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-advisor-additional_pages_list` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: "advisor-information_concern",
      type: "radio_group",
      title: "Do you have a reason to believe that any information given in this application may not be true? For example, the owner answered no to third party questions but you suspect third party involvement.",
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
        "context.application_form": "17-8921"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-advisor-information_concern` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: "advisor-information_concern_details",
      type: "long_form_free_text_field",
      label: "If yes, explain",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            "advisor-information_concern": "yes"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-advisor-information_concern_details` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: "advisor-related_applications_yesno",
      type: "radio_group",
      title: "Are you submitting any other Canada Life insurance applications related to this one? For example, two separate applications for a couple or two business owners.",
      options: [
        {
          value: "yes",
          label: "Yes, complete the information below"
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
        "context.application_form": "17-8921"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-advisor-related_applications_yesno` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: "advisor-related_applications",
      type: "multi_sub_form",
      title: "Related applications",
      max: 3,
      button_text: "Add an application",
      remove_text: "Remove",
      fields: [
        {
          id: "person_insured",
          type: "free_text_field",
          label: "Person to be insured",
          required: required,
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "products",
          type: "checkbox_group",
          title: "Type of insurance",
          options: [
            {
              value: "life",
              label: "Life"
            },
            {
              value: "critical_illness",
              label: "Critical illness"
            },
            {
              value: "disability",
              label: "Disability"
            }
          ],
          required: required,
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "application_number",
          type: "free_text_field",
          label: "Canada Life application number",
          max_length: 23
        }
      ],
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            "advisor-related_applications_yesno": "yes"
          }
        ]
      },
      errors: {
        field_required: "Required",
        generic_error: "Check the rows above"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-advisor-related_applications` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: "advisor-issue_together",
      type: "radio_group",
      title: "Do you want the policies listed above to be issued at the same time?",
      options: [
        {
          value: "yes",
          label: "Yes, issue all policies at the same time"
        },
        {
          value: "no",
          label: "No, issue each policy as it is approved"
        },
        {
          value: "other",
          label: "Other, provide details in the special instructions question"
        }
      ],
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            "advisor-related_applications_yesno": "yes"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-advisor-issue_together` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: "advisor-a8908_heading",
      type: "form_paragraph",
      value: "Advisor’s report",
      style: "background: #D5E8F9; padding: 8px; border-radius: 4px; border-left: 3px solid #2D8DE2; margin-bottom: 12px; display: inline-block; font-weight: bold; font-size: 14px;",
      display_if: {
        "context.application_form": "17-8908"
      }
    },
    {
      id: "advisor-a8908_initiated",
      type: "checkbox_group",
      title: "Who started negotiations for this application?",
      options: [
        {
          value: "advisor",
          label: "Advisor"
        },
        {
          value: "proposed_insured",
          label: "Proposed insured"
        },
        {
          value: "owner",
          label: "Owner"
        },
        {
          value: "cold_call",
          label: "Cold call"
        }
      ],
      required: required,
      errors: {
        field_required: "Required"
      },
      display_if: {
        "context.application_form": "17-8908"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-advisor-a8908_initiated` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: "advisor-a8908_years_known",
      type: "number_field",
      label: "How long have you known the proposed insured(s)? Years",
      min: 0,
      required: required,
      errors: {
        invalid_value: "Enter a valid number",
        field_required: "Required"
      },
      display_if: {
        "context.application_form": "17-8908"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-advisor-a8908_years_known` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: "advisor-a8908_how_well",
      type: "radio_group",
      title: "How well?",
      options: [
        {
          value: "not_at_all",
          label: "Not at all"
        },
        {
          value: "casually",
          label: "Casually"
        },
        {
          value: "well",
          label: "Well"
        }
      ],
      required: required,
      errors: {
        field_required: "Required"
      },
      display_if: {
        "context.application_form": "17-8908"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-advisor-a8908_how_well` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: "advisor-a8908_needs_assessed",
      type: "radio_group",
      title: "Did you personally assess the owner/proposed insured’s goals, needs and priorities?",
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-advisor-a8908_needs_assessed` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: "advisor-a8908_needs_copy",
      type: "radio_group",
      title: "If yes, have you attached a copy of the needs analysis?",
      options: [
        {
          value: "yes",
          label: "Yes"
        },
        {
          value: "no",
          label: "No, check all that apply"
        }
      ],
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            "advisor-a8908_needs_assessed": "yes"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-advisor-a8908_needs_copy` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: "advisor-a8908_needs_reasons",
      type: "checkbox_group",
      title: "Reasons",
      options: [
        {
          value: "refused",
          label: "Refused to go through needs analysis process"
        },
        {
          value: "knew_amount",
          label: "Knew amount of coverage they wanted/needed"
        },
        {
          value: "other",
          label: "Other (specify):"
        }
      ],
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                "advisor-a8908_needs_assessed": "yes"
              },
              {
                "advisor-a8908_needs_copy": "no"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-advisor-a8908_needs_reasons` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: "advisor-a8908_needs_other",
      type: "free_text_field",
      label: "Other reason (specify)",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            "advisor-a8908_needs_reasons.other": "other"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 57,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-advisor-a8908_needs_other` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: "advisor-a8908_explained",
      type: "radio_group",
      title: "Did you explain and document in the client file how the type of insurance coverage recommended meets the owner’s needs?",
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-advisor-a8908_explained` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: "advisor-a8908_explained_no",
      type: "form_paragraph",
      value: "If no, answer the following questions:",
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            "advisor-a8908_explained": "no"
          }
        ]
      }
    },
    {
      id: "advisor-a8908_alternatives",
      type: "radio_group",
      title: "Were other products or options considered or discussed with the client?",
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
            "advisor-a8908_explained": "no"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-advisor-a8908_alternatives` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: "advisor-a8908_suitable",
      type: "radio_group",
      title: "Is the amount, type, benefits/features of the insurance being applied for based on your recommendations?",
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
            "advisor-a8908_explained": "no"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-advisor-a8908_suitable` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: "advisor-a8908_amount_determined",
      type: "free_text_field",
      label: "What amount of insurance was determined through the needs analysis?",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            "advisor-a8908_explained": "no"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 26,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-advisor-a8908_amount_determined` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: "advisor-a8908_amount_recommended",
      type: "free_text_field",
      label: "What amount of insurance did you recommend?",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            "advisor-a8908_explained": "no"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 26,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-advisor-a8908_amount_recommended` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: "advisor-a8908_decision",
      type: "checkbox_group",
      title: "In your opinion, the owner’s decision was:",
      options: [
        {
          value: "needs_and_budget",
          label: "Based on insurance needs, combined with budget"
        },
        {
          value: "limited",
          label: "Limited by their ability or willingness to pay"
        },
        {
          value: "part_of_plan",
          label: "Part of a plan which is to be implemented over time"
        },
        {
          value: "strategy",
          label: "Based on a specific strategy or concept"
        },
        {
          value: "other",
          label: "Other (specify):"
        }
      ],
      required: required,
      errors: {
        field_required: "Required"
      },
      display_if: {
        "context.application_form": "17-8908"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-advisor-a8908_decision` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: "advisor-a8908_strategy_name",
      type: "free_text_field",
      label: "Name of the strategy or concept",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            "advisor-a8908_decision.strategy": "strategy"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 92,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-advisor-a8908_strategy_name` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: "advisor-a8908_decision_other",
      type: "free_text_field",
      label: "Other (specify)",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            "advisor-a8908_decision.other": "other"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 92,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-advisor-a8908_decision_other` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: "advisor-a8908_other_info",
      type: "long_form_free_text_field",
      label: "Tell us any other relevant information that may be useful in reviewing this application",
      display_if: {
        "context.application_form": "17-8908"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-advisor-a8908_other_info` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: "advisor-a8908_1425_heading",
      type: "form_paragraph",
      value: "Disability insurance: initial occupation class (as per the illustration or the Disability insurance advisor guide)",
      style: "background: #D5E8F9; padding: 8px; border-radius: 4px; border-left: 3px solid #2D8DE2; margin-bottom: 12px; display: inline-block; font-weight: bold; font-size: 14px;",
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            "context.coverage.disability": "disability"
          }
        ]
      }
    },
    {
      id: "advisor-a8908_occupation_class",
      type: "free_text_field",
      label: "Initial occupation class",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            "context.coverage.disability": "disability"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 8,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-advisor-a8908_occupation_class` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: "advisor-a8908_occupation_class_upgrade_note",
      type: "form_note",
      value: "Quality risk upgrade program: complete the categories only for occupation classes A, 2A and 3A.",
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            "context.coverage.disability": "disability"
          }
        ]
      }
    },
    {
      id: "advisor-a8908_occupation_class_cat1",
      type: "radio_group",
      title: "Category 1, earned income (net after business expenses and before income tax, including the 20% gross-up if self-employed) in each of the past 2 years:",
      options: [
        {
          value: "0",
          label: "Under $60,000: 0 points"
        },
        {
          value: "15",
          label: "$60,000 to $74,999: 15 points"
        },
        {
          value: "25",
          label: "$75,000 to $119,999: 25 points"
        },
        {
          value: "35",
          label: "$120,000 or more: 35 points"
        }
      ],
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            "context.coverage.disability": "disability"
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-advisor-a8908_occupation_class_cat1` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: "advisor-a8908_occupation_class_cat2",
      type: "radio_group",
      title: "Category 2, number of years in current occupation:",
      options: [
        {
          value: "0",
          label: "Under 3 years: 0 points"
        },
        {
          value: "15",
          label: "3 years: 15 points"
        },
        {
          value: "25",
          label: "4 years: 25 points"
        },
        {
          value: "35",
          label: "5 years or more: 35 points"
        }
      ],
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            "context.coverage.disability": "disability"
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-advisor-a8908_occupation_class_cat2` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: "advisor-a8908_occupation_class_cat3",
      type: "radio_group",
      title: "Category 3, return of premium:",
      options: [
        {
          value: "0",
          label: "No return of premium rider: 0 points"
        },
        {
          value: "15",
          label: "Return of premium 50% rider: 15 points"
        }
      ],
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            "context.coverage.disability": "disability"
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-advisor-a8908_occupation_class_cat3` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: "advisor-a8908_occupation_class_total_ifl",
      type: "iframe_loader",
      src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
      height: "0px",
      input_mapping: {
        c1: "advisor-a8908_occupation_class_cat1",
        c2: "advisor-a8908_occupation_class_cat2",
        c3: "advisor-a8908_occupation_class_cat3"
      },
      meta_data: {
        onRegistered: "inputData = inputData || {}; function n(v) { var x = parseFloat(String(v === undefined || v === null ? '' : v).replace(/[^0-9.\\-]/g, '')); return isNaN(x) ? 0 : x; } function has(v) { return v !== undefined && v !== null && String(v).trim() !== ''; } function f(x) { var s = String(Math.round(x * 100) / 100); var p = s.split('.'); p[0] = p[0].replace(/\\B(?=(\\d{3})+(?!\\d))/g, ','); return p.join('.'); } function sum(keys) { return keys.reduce(function (s, k) { return s + n(inputData[k]); }, 0); } function any(keys) { return keys.some(function (k) { return has(inputData[k]); }); } var K = ['c1', 'c2', 'c3']; return any(K) ? {total: f(sum(K))} : {};",
        onUpdated: "inputData = inputData || {}; function n(v) { var x = parseFloat(String(v === undefined || v === null ? '' : v).replace(/[^0-9.\\-]/g, '')); return isNaN(x) ? 0 : x; } function has(v) { return v !== undefined && v !== null && String(v).trim() !== ''; } function f(x) { var s = String(Math.round(x * 100) / 100); var p = s.split('.'); p[0] = p[0].replace(/\\B(?=(\\d{3})+(?!\\d))/g, ','); return p.join('.'); } function sum(keys) { return keys.reduce(function (s, k) { return s + n(inputData[k]); }, 0); } function any(keys) { return keys.some(function (k) { return has(inputData[k]); }); } var K = ['c1', 'c2', 'c3']; return any(K) ? {total: f(sum(K))} : {};"
      },
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            "context.coverage.disability": "disability"
          }
        ]
      }
    },
    {
      id: "advisor-a8908_concurrent",
      type: "radio_group",
      title: "Concurrent applications: is any owner applying for any other insurance on one or more proposed insureds?",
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-advisor-a8908_concurrent` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: "advisor-a8908_concurrent_who",
      type: "checkbox_group",
      title: "With:",
      options: [
        {
          value: "self_or_insured",
          label: "Self, or another proposed insured"
        },
        {
          value: "household_member",
          label: "Member of the same household (life or critical illness)"
        },
        {
          value: "group_business",
          label: "As part of a group for business insurance"
        }
      ],
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            "advisor-a8908_concurrent": "yes"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-advisor-a8908_concurrent_who` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: "advisor-a8908_concurrent_apps",
      type: "multi_sub_form",
      title: "Concurrent applications",
      max: 4,
      button_text: "Add an application",
      remove_text: "Remove",
      fields: [
        {
          id: "company",
          type: "radio_group",
          title: "Company",
          options: [
            {
              value: "canada_life",
              label: "Canada Life"
            },
            {
              value: "other",
              label: "Other:"
            }
          ],
          required: required,
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "other_company",
          type: "free_text_field",
          label: "Other company",
          required: required,
          display_if: {
            "advisor-a8908_concurrent_apps.$.company": "other"
          },
          errors: {
            field_required: "Required"
          },
          max_length: 23
        },
        {
          id: "insured_name",
          type: "name_field",
          title: "Name of insured",
          label: {
            first_name: "First name",
            last_name: "Last name"
          },
          required: required,
          errors: {
            first_name_required: "Required",
            last_name_required: "Required",
            field_required: "Required"
          }
        },
        {
          id: "birthdate",
          type: "date_field",
          label: "Date of birth",
          required: required,
          errors: {
            invalid_value: "Enter a valid date",
            field_required: "Required"
          }
        },
        {
          id: "products",
          type: "checkbox_group",
          title: "Type of insurance",
          options: [
            {
              value: "life",
              label: "Life"
            },
            {
              value: "critical_illness",
              label: "Critical illness"
            },
            {
              value: "disability",
              label: "Disability"
            }
          ],
          required: required,
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "application_number",
          type: "free_text_field",
          label: "Application or policy number",
          max_length: 23
        }
      ],
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            "advisor-a8908_concurrent": "yes"
          }
        ]
      },
      errors: {
        field_required: "Required",
        generic_error: "Check the rows above"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-advisor-a8908_concurrent_apps` }] : undefined,
      editable: is_client ? true : undefined
    }
  ].filter(({ should_compile }) => should_compile || should_compile === undefined);

  removeShouldCompile(fields);
  return applyDisplayIf(fields, display_if);
};
