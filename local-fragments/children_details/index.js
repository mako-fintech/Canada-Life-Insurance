/**
 * Children's shared questions: health and family (17-8921), section 15's parent questions, family history and purposes (17-8908).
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
      id: `${draft ? "draft-" : ""}policy-children_health_heading`,
      type: "form_paragraph",
      value: "Applying for child life insurance of $250,000 or less",
      style: "background: #D5E8F9; padding: 8px; border-radius: 4px; border-left: 3px solid #2D8DE2; margin-bottom: 12px; display: inline-block; font-weight: bold; font-size: 14px;",
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
          }
        ]
      }
    },
    {
      id: `${draft ? "draft-" : ""}policy-children_6_2`,
      type: "radio_group",
      eim: hasEim("children_6_2", fragment_params),
      title: "Does any child to be covered under this policy have (or ever had) conditions such as: acquired immunodeficiency syndrome (AIDS), or a positive test for HIV, the AIDS virus; disorder of the heart and arteries; asthma; cancer; cerebral palsy; cystic fibrosis; diabetes; epilepsy; heart murmur; seizure?",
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
            "context.application_form": "17-8921"
          },
          {
            [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-children_6_2` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-children_6_3`,
      type: "radio_group",
      eim: hasEim("children_6_3", fragment_params),
      title: "Was any child intended to be covered under this policy born with any other medical conditions not listed above?",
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
            "context.application_form": "17-8921"
          },
          {
            [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-children_6_3` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-children_6_4`,
      type: "radio_group",
      eim: hasEim("children_6_4", fragment_params),
      title: "Within the past 12 months has any child intended to be covered under this policy been ill for more than 10 days in a row or been hospitalized for more than 7 days in total?",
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
            "context.application_form": "17-8921"
          },
          {
            [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-children_6_4` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-children_health_details`,
      type: "multi_sub_form",
      title: "Child’s health details (complete for any yes answer above)",
      max: 5,
      button_text: "Add details",
      remove_text: "Remove",
      fields: [
        {
          id: "question",
          type: "free_text_field",
          eim: hasEim("children_health_details_question", fragment_params),
          label: "Question answered yes to (for example 6.2)",
          required: required,
          errors: {
            field_required: "Required"
          },
          max_length: 6
        },
        {
          id: "children",
          type: "checkbox_group",
          eim: hasEim("children_health_details_children", fragment_params),
          title: "Child to be insured (check all that apply)",
          options: [
            {
              value: "child_1",
              label: "Child to be insured 1"
            },
            {
              value: "child_2",
              label: "Child to be insured 2"
            },
            {
              value: "child_3",
              label: "Child to be insured 3"
            },
            {
              value: "child_4",
              label: "Child to be insured 4"
            }
          ],
          required: required,
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "provider",
          type: "radio_group",
          eim: hasEim("children_health_details_provider", fragment_params),
          title: "Name and address of healthcare provider",
          options: [
            {
              value: "same_as_6_1",
              label: "Same as the child’s regular healthcare provider"
            },
            {
              value: "as_indicated",
              label: "As indicated below"
            }
          ],
          required: required,
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "provider_details",
          type: "free_text_field",
          eim: hasEim("children_health_details_provider_details", fragment_params),
          label: "Name and address of healthcare provider",
          required: required,
          display_if: {
            [`${draft ? "draft-" : ""}policy-children_health_details.$.provider`]: "as_indicated"
          },
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "description",
          type: "long_form_free_text_field",
          eim: hasEim("children_health_details_description", fragment_params),
          label: "Describe the: 1. Condition or symptoms, 2. When the symptoms first occurred, 3. The tests, results, and treatment",
          required: required,
          errors: {
            field_required: "Required"
          }
        }
      ],
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
              },
              {
                $or: [
                  {
                    [`${draft ? "draft-" : ""}policy-children_6_2`]: "yes"
                  },
                  {
                    [`${draft ? "draft-" : ""}policy-children_6_3`]: "yes"
                  },
                  {
                    [`${draft ? "draft-" : ""}policy-children_6_4`]: "yes"
                  }
                ]
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required",
        generic_error: "Check the rows above"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-children_health_details` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-children_6_6`,
      type: "radio_group",
      eim: hasEim("children_6_6", fragment_params),
      title: "Does any child intended to be covered under this policy have (or ever had) a biological immediate family member (father, mother, brothers or sisters) who was diagnosed with any of the following conditions: cancer; cystic fibrosis; diabetes; heart disease; Huntington’s chorea; muscular dystrophy; Parkinson’s disease; polycystic kidney disease; stroke; or any other hereditary diseases or disorders?",
      options: [
        {
          value: "yes",
          label: "Yes, provide details below"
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
            "context.application_form": "17-8921"
          },
          {
            [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-children_6_6` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-children_family_history`,
      type: "multi_sub_form",
      title: "Details of the child’s biological family history",
      max: 6,
      button_text: "Add a family member",
      remove_text: "Remove",
      fields: [
        {
          id: "children",
          type: "checkbox_group",
          eim: hasEim("children_family_history_children", fragment_params),
          title: "Child to be insured (check all that apply)",
          options: [
            {
              value: "child_1",
              label: "Child to be insured 1"
            },
            {
              value: "child_2",
              label: "Child to be insured 2"
            },
            {
              value: "child_3",
              label: "Child to be insured 3"
            },
            {
              value: "child_4",
              label: "Child to be insured 4"
            }
          ],
          required: required,
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "relative",
          type: "radio_group",
          eim: hasEim("children_family_history_relative", fragment_params),
          title: "Person with condition",
          options: [
            {
              value: "father",
              label: "Father"
            },
            {
              value: "mother",
              label: "Mother"
            },
            {
              value: "brother",
              label: "Brother"
            },
            {
              value: "sister",
              label: "Sister"
            }
          ],
          required: required,
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "age_diagnosed",
          type: "number_field",
          eim: hasEim("children_family_history_age_diagnosed", fragment_params),
          label: "Age when diagnosed",
          min: 0,
          max: 130,
          required: required,
          errors: {
            invalid_value: "Enter a valid number",
            field_required: "Required"
          }
        },
        {
          id: "condition",
          type: "free_text_field",
          eim: hasEim("children_family_history_condition", fragment_params),
          label: "Description of the condition",
          required: required,
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "current_age",
          type: "number_field",
          eim: hasEim("children_family_history_current_age", fragment_params),
          label: "Current age, if living",
          min: 0,
          max: 130,
          errors: {
            invalid_value: "Enter a valid number"
          }
        },
        {
          id: "death_details",
          type: "free_text_field",
          eim: hasEim("children_family_history_death_details", fragment_params),
          label: "If not living, age at death and cause"
        }
      ],
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
              },
              {
                [`${draft ? "draft-" : ""}policy-children_6_6`]: "yes"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required",
        generic_error: "Check the rows above"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-children_family_history` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-children_purposes`,
      type: "checkbox_group",
      eim: hasEim("children_purposes", fragment_params),
      title: "Why are you applying for this child life insurance? Check all that apply:",
      options: [
        {
          value: "financial_plan",
          label: "As part of an overall financial plan"
        },
        {
          value: "insurability",
          label: "Preserve the children’s insurability"
        },
        {
          value: "family_protection",
          label: "Family protection"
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
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-children_purposes` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-children_purposes_other`,
      type: "free_text_field",
      eim: hasEim("children_purposes_other", fragment_params),
      label: "Other reason (specify)",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
              },
              {
                [`${draft ? "draft-" : ""}policy-children_purposes.other`]: "other"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 81,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-children_purposes_other` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-parents_heading`,
      type: "form_paragraph",
      value: "Parents or guardians of the children to be insured",
      style: "background: #D5E8F9; padding: 8px; border-radius: 4px; border-left: 3px solid #2D8DE2; margin-bottom: 12px; display: inline-block; font-weight: bold; font-size: 14px;",
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
          }
        ]
      }
    },
    {
      id: `${draft ? "draft-" : ""}policy-parent_1_net_worth`,
      type: "currency_field",
      label: "Personal net worth of parent or guardian 1 (assets minus liabilities)",
      currency: "CAD",
      required_if: {
        [`${draft ? "draft-" : ""}policy-parents_combined_net_worth`]: {
          $truthy: false
        }
      },
      errors: {
        field_required: "Give each parent’s net worth, or the combined net worth"
      },
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
          }
        ]
      },
      eim: hasEim("parent_1_net_worth", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-parent_1_net_worth` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-parent_2_net_worth`,
      type: "currency_field",
      label: "Personal net worth of parent or guardian 2",
      currency: "CAD",
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
          }
        ]
      },
      eim: hasEim("parent_2_net_worth", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-parent_2_net_worth` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-parents_combined_net_worth`,
      type: "currency_field",
      label: "Or combined net worth",
      currency: "CAD",
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
          }
        ]
      },
      eim: hasEim("parents_combined_net_worth", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-parents_combined_net_worth` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-parents_bankruptcy`,
      type: "radio_group",
      eim: hasEim("parents_bankruptcy", fragment_params),
      title: "Within the past 5 years, have the parents or guardians been insolvent, applied for or declared bankruptcy, or submitted a formal consumer proposal to seek protection from creditors?",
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
            "context.application_form": "17-8921"
          },
          {
            [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-parents_bankruptcy` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-parents_bankruptcy_details`,
      type: "free_text_field",
      eim: hasEim("parents_bankruptcy_details", fragment_params),
      label: "If yes, provide details",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
              },
              {
                [`${draft ? "draft-" : ""}policy-parents_bankruptcy`]: "yes"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 75,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-parents_bankruptcy_details` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-parents_bankruptcy_discharged`,
      type: "radio_group",
      eim: hasEim("parents_bankruptcy_discharged", fragment_params),
      title: "In the case of bankruptcy, has it been discharged?",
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
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
              },
              {
                [`${draft ? "draft-" : ""}policy-parents_bankruptcy`]: "yes"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-parents_bankruptcy_discharged` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-parents_discharge_date`,
      type: "date_field",
      eim: hasEim("parents_discharge_date", fragment_params),
      label: "If yes, date discharged",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
              },
              {
                $and: [
                  {
                    [`${draft ? "draft-" : ""}policy-parents_bankruptcy`]: "yes"
                  },
                  {
                    [`${draft ? "draft-" : ""}policy-parents_bankruptcy_discharged`]: "yes"
                  }
                ]
              }
            ]
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid date",
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-parents_discharge_date` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-parents_not_discharged_reason`,
      type: "free_text_field",
      eim: hasEim("parents_not_discharged_reason", fragment_params),
      label: "If no, explain why not",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
              },
              {
                $and: [
                  {
                    [`${draft ? "draft-" : ""}policy-parents_bankruptcy`]: "yes"
                  },
                  {
                    [`${draft ? "draft-" : ""}policy-parents_bankruptcy_discharged`]: "no"
                  }
                ]
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 67,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-parents_not_discharged_reason` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-parents_have_insurance`,
      type: "radio_group",
      eim: hasEim("parents_have_insurance", fragment_params),
      title: "For any child to be insured, do the parents also have individual life insurance in force or have any applications pending?",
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
            "context.application_form": "17-8921"
          },
          {
            [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-parents_have_insurance` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-parent_1_policy_status`,
      type: "radio_group",
      eim: hasEim("parent_1_policy_status", fragment_params),
      title: "Status of policy (parent or guardian 1)",
      options: [
        {
          value: "in_force",
          label: "In force"
        },
        {
          value: "awaiting_approval",
          label: "Awaiting approval"
        }
      ],
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
              },
              {
                [`${draft ? "draft-" : ""}policy-parents_have_insurance`]: "yes"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-parent_1_policy_status` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-parent_1_insurance_amount`,
      type: "currency_field",
      eim: hasEim("parent_1_insurance_amount", fragment_params),
      label: "Amount of insurance (parent or guardian 1)",
      currency: "CAD",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
              },
              {
                [`${draft ? "draft-" : ""}policy-parents_have_insurance`]: "yes"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-parent_1_insurance_amount` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-parent_2_policy_status`,
      type: "radio_group",
      eim: hasEim("parent_2_policy_status", fragment_params),
      title: "Status of policy (parent or guardian 2)",
      options: [
        {
          value: "in_force",
          label: "In force"
        },
        {
          value: "awaiting_approval",
          label: "Awaiting approval"
        }
      ],
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
              },
              {
                [`${draft ? "draft-" : ""}policy-parents_have_insurance`]: "yes"
              }
            ]
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-parent_2_policy_status` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-parent_2_insurance_amount`,
      type: "currency_field",
      eim: hasEim("parent_2_insurance_amount", fragment_params),
      label: "Amount of insurance (parent or guardian 2)",
      currency: "CAD",
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
              },
              {
                [`${draft ? "draft-" : ""}policy-parents_have_insurance`]: "yes"
              }
            ]
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-parent_2_insurance_amount` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-parents_no_insurance_reason`,
      type: "free_text_field",
      eim: hasEim("parents_no_insurance_reason", fragment_params),
      label: "If no, state why not",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
              },
              {
                [`${draft ? "draft-" : ""}policy-parents_have_insurance`]: "no"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 84,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-parents_no_insurance_reason` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-children_have_siblings`,
      type: "radio_group",
      eim: hasEim("children_have_siblings", fragment_params),
      title: "For any child to be insured, do they have brothers or sisters?",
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
            "context.application_form": "17-8921"
          },
          {
            [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-children_have_siblings` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-siblings_same_coverage`,
      type: "radio_group",
      eim: hasEim("siblings_same_coverage", fragment_params),
      title: "If yes, do all of the brothers and sisters have (or will they have) the same amount of insurance?",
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
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
              },
              {
                [`${draft ? "draft-" : ""}policy-children_have_siblings`]: "yes"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-siblings_same_coverage` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-siblings_coverage_reason`,
      type: "free_text_field",
      eim: hasEim("siblings_coverage_reason", fragment_params),
      label: "If no, state why not",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
              },
              {
                $and: [
                  {
                    [`${draft ? "draft-" : ""}policy-children_have_siblings`]: "yes"
                  },
                  {
                    [`${draft ? "draft-" : ""}policy-siblings_same_coverage`]: "no"
                  }
                ]
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 75,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-siblings_coverage_reason` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_s15_heading`,
      type: "form_paragraph",
      value: "Personal/medical information for proposed insured children. The parent or legal guardian providing this information must have sufficient knowledge of the child to give complete and accurate answers.",
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                $or: [
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "1",
                                    "2",
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_1-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "2",
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_2-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_3-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_4-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  }
                ]
              },
              {
                $or: [
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "1",
                                    "2",
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_1-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "2",
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_2-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_3-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_4-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      }
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_15_1`,
      type: "radio_group",
      eim: hasEim("a8908_15_1", fragment_params),
      title: "Is the parent or legal guardian, who has sufficient knowledge about the child and is providing the information, physically present as the advisor is recording all the answers to the questions?",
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
                $or: [
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "1",
                                    "2",
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_1-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "2",
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_2-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_3-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_4-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  }
                ]
              },
              {
                $or: [
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "1",
                                    "2",
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_1-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "2",
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_2-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_3-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_4-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-a8908_15_1` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_15_1_if_no`,
      type: "free_text_field",
      eim: hasEim("a8908_15_1_if_no", fragment_params),
      label: "If no, provide reason",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                $or: [
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "1",
                                    "2",
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_1-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "2",
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_2-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_3-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_4-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  }
                ]
              },
              {
                $and: [
                  {
                    $or: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "1",
                                        "2",
                                        "3",
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_1-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "2",
                                        "3",
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_2-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "3",
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_3-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_4-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      }
                    ]
                  },
                  {
                    [`${draft ? "draft-" : ""}policy-a8908_15_1`]: "no"
                  }
                ]
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 75,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-a8908_15_1_if_no` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_15_2`,
      type: "radio_group",
      eim: hasEim("a8908_15_2", fragment_params),
      title: "Do either or both parents, or the legal guardian have any critical illness, long-term care, or any individual, association, group or other life, disability income or overhead expense insurance in force or pending?",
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
                $or: [
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "1",
                                    "2",
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_1-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "2",
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_2-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_3-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_4-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  }
                ]
              },
              {
                $or: [
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "1",
                                    "2",
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_1-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "2",
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_2-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_3-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_4-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-a8908_15_2` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_15_2_if_no`,
      type: "free_text_field",
      eim: hasEim("a8908_15_2_if_no", fragment_params),
      label: "If no, provide full details",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                $or: [
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "1",
                                    "2",
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_1-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "2",
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_2-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_3-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_4-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  }
                ]
              },
              {
                $and: [
                  {
                    $or: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "1",
                                        "2",
                                        "3",
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_1-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "2",
                                        "3",
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_2-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "3",
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_3-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_4-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      }
                    ]
                  },
                  {
                    [`${draft ? "draft-" : ""}policy-a8908_15_2`]: "no"
                  }
                ]
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 75,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-a8908_15_2_if_no` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_parents_insurance`,
      type: "multi_sub_form",
      title: "Parents’ or legal guardian’s insurance",
      max: 4,
      button_text: "Add a policy",
      remove_text: "Remove",
      fields: [
        {
          id: "insured",
          type: "checkbox_group",
          eim: hasEim("a8908_parents_insurance_insured", fragment_params),
          title: "Insured person",
          options: [
            {
              value: "father",
              label: "Father"
            },
            {
              value: "mother",
              label: "Mother"
            },
            {
              value: "legal_guardian",
              label: "Legal guardian"
            }
          ],
          required: required,
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "company",
          type: "free_text_field",
          eim: hasEim("a8908_parents_insurance_company", fragment_params),
          label: "Name of company",
          required: required,
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "type",
          type: "free_text_field",
          eim: hasEim("a8908_parents_insurance_type", fragment_params),
          label: "Type of insurance",
          required: required,
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "amount",
          type: "number_field",
          eim: hasEim("a8908_parents_insurance_amount", fragment_params),
          label: "Amount of insurance ($)",
          min: 0,
          required: required,
          errors: {
            invalid_value: "Enter a valid number",
            field_required: "Required"
          }
        },
        {
          id: "policy_number",
          type: "free_text_field",
          eim: hasEim("a8908_parents_insurance_policy_number", fragment_params),
          label: "Policy number"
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
                $or: [
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "1",
                                    "2",
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_1-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "2",
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_2-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_3-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_4-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  }
                ]
              },
              {
                $and: [
                  {
                    $or: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "1",
                                        "2",
                                        "3",
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_1-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "2",
                                        "3",
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_2-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "3",
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_3-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_4-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      }
                    ]
                  },
                  {
                    [`${draft ? "draft-" : ""}policy-a8908_15_2`]: "yes"
                  }
                ]
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required",
        generic_error: "Check the rows above"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-a8908_parents_insurance` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_15_3_1`,
      type: "radio_group",
      eim: hasEim("a8908_15_3_1", fragment_params),
      title: "Is the parent or legal guardian a Canadian citizen or permanent resident?",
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
                $or: [
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "1",
                                    "2",
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_1-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "2",
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_2-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_3-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_4-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  }
                ]
              },
              {
                $or: [
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "1",
                                    "2",
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_1-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "2",
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_2-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_3-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_4-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-a8908_15_3_1` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_15_3_2`,
      type: "radio_group",
      eim: hasEim("a8908_15_3_2", fragment_params),
      title: "If no, has the parent or legal guardian applied for permanent resident status? Yes, provide a copy or acknowledgement of the application and date of application: (day/month/year) No, provide full details: 15.4 Annual earned income of the parent or legal guardian ($) 15.5 Does the child have in force, pending or contemplated life or critical illness (CI) insurance? Yes, provide details below No Child: 1 2 3 4 Name of company: Canada Life Other: Type of insurance: Amount of insurance ($) (for CI, see note below) Status of policy: In force, year issued: Pending or contemplated Will coverage be changed or replaced? No Changed (provide details): Replaced (if replacing Canada Life, London Life or Great-West Life policy, provide policy number): For critical illness insurance, if the coverage amount automatically increases, provide the ultimate amount.     15. Personal/medical information for pr",
      options: [
        {
          value: "yes",
          label: "Yes, provide a copy or acknowledgement of the application and date of application:"
        },
        {
          value: "no",
          label: "No, provide full details:"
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
                $or: [
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "1",
                                    "2",
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_1-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "2",
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_2-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_3-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_4-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  }
                ]
              },
              {
                $and: [
                  {
                    $or: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "1",
                                        "2",
                                        "3",
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_1-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "2",
                                        "3",
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_2-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "3",
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_3-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_4-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      }
                    ]
                  },
                  {
                    [`${draft ? "draft-" : ""}policy-a8908_15_3_1`]: "no"
                  }
                ]
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-a8908_15_3_2` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_15_3_day_month_year`,
      type: "date_field",
      eim: hasEim("a8908_15_3_day_month_year", fragment_params),
      label: "",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                $or: [
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "1",
                                    "2",
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_1-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "2",
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_2-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_3-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_4-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  }
                ]
              },
              {
                $and: [
                  {
                    $or: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "1",
                                        "2",
                                        "3",
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_1-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "2",
                                        "3",
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_2-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "3",
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_3-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_4-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      }
                    ]
                  },
                  {
                    [`${draft ? "draft-" : ""}policy-a8908_15_3_2`]: "yes"
                  }
                ]
              }
            ]
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid date",
        field_required: "Required"
      },
      title: "Date",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-a8908_15_3_day_month_year` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_15_3_provide_full_details`,
      type: "free_text_field",
      eim: hasEim("a8908_15_3_provide_full_details", fragment_params),
      label: "Provide full details",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                $or: [
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "1",
                                    "2",
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_1-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "2",
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_2-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_3-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_4-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  }
                ]
              },
              {
                $and: [
                  {
                    $or: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "1",
                                        "2",
                                        "3",
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_1-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "2",
                                        "3",
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_2-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "3",
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_3-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_4-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      }
                    ]
                  },
                  {
                    [`${draft ? "draft-" : ""}policy-a8908_15_3_2`]: "no"
                  }
                ]
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      title: "Full details",
      max_length: 92,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-a8908_15_3_provide_full_details` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_15_4_annual_earned_income_of`,
      type: "free_text_field",
      eim: hasEim("a8908_15_4_annual_earned_income_of", fragment_params),
      label: "Annual earned income of the parent or legal guardian (in dollars)",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                $or: [
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "1",
                                    "2",
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_1-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "2",
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_2-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_3-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_4-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  }
                ]
              },
              {
                $or: [
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "1",
                                    "2",
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_1-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "2",
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_2-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_3-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_4-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 26,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-a8908_15_4_annual_earned_income_of` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_15_5_1`,
      type: "radio_group",
      eim: hasEim("a8908_15_5_1", fragment_params),
      title: "Does the child have in force, pending or contemplated life or critical illness (CI) insurance? Yes, provide details below No Child: 1 2 3 4 Name of company: Canada Life Other: Type of insurance: Amount of insurance ($) (for CI, see note below) Status of policy: In force, year issued: Pending or contemplated Will coverage be changed or replaced? No Changed (provide details): Replaced (if replacing Canada Life, London Life or Great-West Life policy, provide policy number): For critical illness insurance, if the coverage amount automatically increases, provide the ultimate amount.     15. Personal/medical information for proposed insured children (continued) 15.5 (continued) Child: 1 2 3 4 Name of company: Canada Life Other: Type of insurance: Amount of insurance ($) (for CI, see note below) Status of policy: In force, year issued: Pending or contemplated Will coverage be changed or replace",
      options: [
        {
          value: "yes",
          label: "Yes, provide details below"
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
                $or: [
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "1",
                                    "2",
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_1-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "2",
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_2-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_3-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_4-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  }
                ]
              },
              {
                $or: [
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "1",
                                    "2",
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_1-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "2",
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_2-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_3-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_4-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-a8908_15_5_1` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_child_insurance`,
      type: "multi_sub_form",
      title: "Child’s insurance in force, pending or contemplated",
      max: 4,
      button_text: "Add a policy",
      remove_text: "Remove",
      fields: [
        {
          id: "which_child",
          type: "radio_group",
          eim: hasEim("a8908_child_insurance_which_child", fragment_params),
          title: "Which child",
          options: [
            {
              value: "child_1",
              label: "Child 1"
            },
            {
              value: "child_2",
              label: "Child 2"
            },
            {
              value: "child_3",
              label: "Child 3"
            },
            {
              value: "child_4",
              label: "Child 4"
            }
          ],
          required: required,
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "status_of_policy",
          type: "radio_group",
          eim: hasEim("a8908_child_insurance_status_of_policy", fragment_params),
          title: "Status of policy",
          options: [
            {
              value: "in_force_year",
              label: "In force, year issued:"
            },
            {
              value: "pending_or_contemplated",
              label: "Pending or contemplated"
            }
          ],
          required: required,
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "year_issued",
          type: "free_text_field",
          eim: hasEim("a8908_child_insurance_year_issued", fragment_params),
          label: "Year issued",
          required: required,
          errors: {
            field_required: "Required"
          },
          max_length: 6
        },
        {
          id: "name_of_company",
          type: "radio_group",
          eim: hasEim("a8908_child_insurance_name_of_company", fragment_params),
          title: "Name of company",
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
          id: "other",
          type: "free_text_field",
          eim: hasEim("a8908_child_insurance_other", fragment_params),
          label: "Other",
          required: required,
          errors: {
            field_required: "Required"
          },
          max_length: 35
        },
        {
          id: "will_coverage_be",
          type: "radio_group",
          eim: hasEim("a8908_child_insurance_will_coverage_be", fragment_params),
          title: "Will coverage be changed or replaced?",
          options: [
            {
              value: "no",
              label: "No"
            },
            {
              value: "changed_provide_details",
              label: "Changed (provide details):"
            },
            {
              value: "replaced_if_replacing",
              label: "Replaced (if replacing Canada Life, London Life or"
            }
          ],
          required: required,
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "type_of_insurance",
          type: "free_text_field",
          eim: hasEim("a8908_child_insurance_type_of_insurance", fragment_params),
          label: "Type of insurance",
          required: required,
          errors: {
            field_required: "Required"
          },
          max_length: 35
        },
        {
          id: "details",
          type: "free_text_field",
          eim: hasEim("a8908_child_insurance_details", fragment_params),
          label: "Details",
          required: required,
          errors: {
            field_required: "Required"
          },
          max_length: 46
        },
        {
          id: "amount_of_insurance",
          type: "free_text_field",
          eim: hasEim("a8908_child_insurance_amount_of_insurance", fragment_params),
          label: "Amount of insurance (in dollars): For critical illness insurance, if the coverage amount automatically increases, provide the ultimate amount",
          required: required,
          errors: {
            field_required: "Required"
          },
          max_length: 35
        },
        {
          id: "policy_number",
          type: "free_text_field",
          eim: hasEim("a8908_child_insurance_policy_number", fragment_params),
          label: "Policy number",
          required: required,
          errors: {
            field_required: "Required"
          },
          max_length: 33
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
                $or: [
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "1",
                                    "2",
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_1-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "2",
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_2-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_3-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_4-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  }
                ]
              },
              {
                $and: [
                  {
                    $or: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "1",
                                        "2",
                                        "3",
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_1-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "2",
                                        "3",
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_2-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "3",
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_3-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_4-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      }
                    ]
                  },
                  {
                    [`${draft ? "draft-" : ""}policy-a8908_15_5_1`]: "yes"
                  }
                ]
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required",
        generic_error: "Check the rows above"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-a8908_child_insurance` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_15_7_1`,
      type: "radio_group",
      eim: hasEim("a8908_15_7_1", fragment_params),
      title: "Does the child have any siblings?",
      options: [
        {
          value: "yes",
          label: "Yes, provide details below"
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
                $or: [
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "1",
                                    "2",
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_1-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "2",
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_2-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_3-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_4-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  }
                ]
              },
              {
                $or: [
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "1",
                                    "2",
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_1-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "2",
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_2-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_3-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_4-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-a8908_15_7_1` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_15_7_2`,
      type: "radio_group",
      eim: hasEim("a8908_15_7_2", fragment_params),
      title: "Do the siblings have any critical illness or life insurance in force or pending?",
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
                $or: [
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "1",
                                    "2",
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_1-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "2",
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_2-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_3-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_4-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  }
                ]
              },
              {
                $and: [
                  {
                    [`${draft ? "draft-" : ""}policy-a8908_15_7_1`]: "yes"
                  },
                  {
                    $or: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "1",
                                        "2",
                                        "3",
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_1-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "2",
                                        "3",
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_2-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "3",
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_3-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_4-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-a8908_15_7_2` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_15_7_2_if_no`,
      type: "free_text_field",
      eim: hasEim("a8908_15_7_2_if_no", fragment_params),
      label: "If no, explain why",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                $or: [
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "1",
                                    "2",
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_1-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "2",
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_2-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_3-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_4-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  }
                ]
              },
              {
                $and: [
                  {
                    [`${draft ? "draft-" : ""}policy-a8908_15_7_1`]: "yes"
                  },
                  {
                    $and: [
                      {
                        $or: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    $and: [
                                      {
                                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                      },
                                      {
                                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                                          $in: [
                                            "1",
                                            "2",
                                            "3",
                                            "4"
                                          ]
                                        }
                                      }
                                    ]
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_1-a8908_ci_amount`]: "over_25k"
                              }
                            ]
                          },
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    $and: [
                                      {
                                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                      },
                                      {
                                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                                          $in: [
                                            "2",
                                            "3",
                                            "4"
                                          ]
                                        }
                                      }
                                    ]
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_2-a8908_ci_amount`]: "over_25k"
                              }
                            ]
                          },
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    $and: [
                                      {
                                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                      },
                                      {
                                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                                          $in: [
                                            "3",
                                            "4"
                                          ]
                                        }
                                      }
                                    ]
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_3-a8908_ci_amount`]: "over_25k"
                              }
                            ]
                          },
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    $and: [
                                      {
                                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                      },
                                      {
                                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                                          $in: [
                                            "4"
                                          ]
                                        }
                                      }
                                    ]
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_4-a8908_ci_amount`]: "over_25k"
                              }
                            ]
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-a8908_15_7_2`]: "no"
                      }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 84,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-a8908_15_7_2_if_no` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_15_7_3`,
      type: "radio_group",
      eim: hasEim("a8908_15_7_3", fragment_params),
      title: "If yes, is the type of coverage (critical illness or life insurance) on the sibling(s) basically equal, i.e., the same face amount or premium?",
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
                $or: [
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "1",
                                    "2",
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_1-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "2",
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_2-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_3-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_4-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  }
                ]
              },
              {
                $and: [
                  {
                    $or: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "1",
                                        "2",
                                        "3",
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_1-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "2",
                                        "3",
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_2-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "3",
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_3-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_4-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      }
                    ]
                  },
                  {
                    [`${draft ? "draft-" : ""}policy-a8908_15_7_2`]: "yes"
                  }
                ]
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-a8908_15_7_3` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_15_7_3_details`,
      type: "free_text_field",
      eim: hasEim("a8908_15_7_3_details", fragment_params),
      label: "If yes, provide amounts: Life insurance (in dollars)",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                $or: [
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "1",
                                    "2",
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_1-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "2",
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_2-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_3-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_4-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  }
                ]
              },
              {
                $and: [
                  {
                    $or: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "1",
                                        "2",
                                        "3",
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_1-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "2",
                                        "3",
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_2-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "3",
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_3-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_4-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      }
                    ]
                  },
                  {
                    [`${draft ? "draft-" : ""}policy-a8908_15_7_3`]: "yes"
                  }
                ]
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 32,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-a8908_15_7_3_details` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_15_7_critical_illness_insurance_in`,
      type: "free_text_field",
      eim: hasEim("a8908_15_7_critical_illness_insurance_in", fragment_params),
      label: "Critical illness insurance (in dollars)",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                $or: [
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "1",
                                    "2",
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_1-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "2",
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_2-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_3-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_4-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  }
                ]
              },
              {
                $and: [
                  {
                    $or: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "1",
                                        "2",
                                        "3",
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_1-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "2",
                                        "3",
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_2-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "3",
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_3-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_4-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      }
                    ]
                  },
                  {
                    [`${draft ? "draft-" : ""}policy-a8908_15_7_3`]: "yes"
                  }
                ]
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      title: "Critical illness insurance amount ($)",
      max_length: 32,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-a8908_15_7_critical_illness_insurance_in` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_child_family_history`,
      type: "radio_group",
      eim: hasEim("a8908_child_family_history", fragment_params),
      title: "Have any of the child’s biological immediate family members (father, mother, brothers or sisters) had heart disease, stroke, cancer, diabetes, kidney disease or any other hereditary disease or disorder?",
      options: [
        {
          value: "yes",
          label: "Yes, complete the following"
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
                $or: [
                  {
                    $or: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "1",
                                        "2",
                                        "3",
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_1-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "2",
                                        "3",
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_2-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "3",
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_3-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_4-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      }
                    ]
                  },
                  {
                    $or: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "1",
                                    "2",
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            $or: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}child_1-a8908_ci_amount`]: "25k_or_less"
                                  }
                                ]
                              },
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}child_1-a8908_term_rider`]: "yes"
                                  },
                                  {
                                    $or: [
                                      {
                                        [`${draft ? "draft-" : ""}child_1-a8908_ci`]: {
                                          $ne: "yes"
                                        }
                                      },
                                      {
                                        [`${draft ? "draft-" : ""}child_1-a8908_ci_amount`]: {
                                          $ne: "over_25k"
                                        }
                                      }
                                    ]
                                  }
                                ]
                              }
                            ]
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "2",
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            $or: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}child_2-a8908_ci_amount`]: "25k_or_less"
                                  }
                                ]
                              },
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}child_2-a8908_term_rider`]: "yes"
                                  },
                                  {
                                    $or: [
                                      {
                                        [`${draft ? "draft-" : ""}child_2-a8908_ci`]: {
                                          $ne: "yes"
                                        }
                                      },
                                      {
                                        [`${draft ? "draft-" : ""}child_2-a8908_ci_amount`]: {
                                          $ne: "over_25k"
                                        }
                                      }
                                    ]
                                  }
                                ]
                              }
                            ]
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            $or: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}child_3-a8908_ci_amount`]: "25k_or_less"
                                  }
                                ]
                              },
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}child_3-a8908_term_rider`]: "yes"
                                  },
                                  {
                                    $or: [
                                      {
                                        [`${draft ? "draft-" : ""}child_3-a8908_ci`]: {
                                          $ne: "yes"
                                        }
                                      },
                                      {
                                        [`${draft ? "draft-" : ""}child_3-a8908_ci_amount`]: {
                                          $ne: "over_25k"
                                        }
                                      }
                                    ]
                                  }
                                ]
                              }
                            ]
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            $or: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}child_4-a8908_ci_amount`]: "25k_or_less"
                                  }
                                ]
                              },
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}child_4-a8908_term_rider`]: "yes"
                                  },
                                  {
                                    $or: [
                                      {
                                        [`${draft ? "draft-" : ""}child_4-a8908_ci`]: {
                                          $ne: "yes"
                                        }
                                      },
                                      {
                                        [`${draft ? "draft-" : ""}child_4-a8908_ci_amount`]: {
                                          $ne: "over_25k"
                                        }
                                      }
                                    ]
                                  }
                                ]
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  }
                ]
              },
              {
                $or: [
                  {
                    $or: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "1",
                                        "2",
                                        "3",
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_1-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "2",
                                        "3",
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_2-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "3",
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_3-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_4-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      }
                    ]
                  },
                  {
                    $or: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "1",
                                    "2",
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            $or: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}child_1-a8908_ci_amount`]: "25k_or_less"
                                  }
                                ]
                              },
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}child_1-a8908_term_rider`]: "yes"
                                  },
                                  {
                                    $or: [
                                      {
                                        [`${draft ? "draft-" : ""}child_1-a8908_ci`]: {
                                          $ne: "yes"
                                        }
                                      },
                                      {
                                        [`${draft ? "draft-" : ""}child_1-a8908_ci_amount`]: {
                                          $ne: "over_25k"
                                        }
                                      }
                                    ]
                                  }
                                ]
                              }
                            ]
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "2",
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            $or: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}child_2-a8908_ci_amount`]: "25k_or_less"
                                  }
                                ]
                              },
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}child_2-a8908_term_rider`]: "yes"
                                  },
                                  {
                                    $or: [
                                      {
                                        [`${draft ? "draft-" : ""}child_2-a8908_ci`]: {
                                          $ne: "yes"
                                        }
                                      },
                                      {
                                        [`${draft ? "draft-" : ""}child_2-a8908_ci_amount`]: {
                                          $ne: "over_25k"
                                        }
                                      }
                                    ]
                                  }
                                ]
                              }
                            ]
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            $or: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}child_3-a8908_ci_amount`]: "25k_or_less"
                                  }
                                ]
                              },
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}child_3-a8908_term_rider`]: "yes"
                                  },
                                  {
                                    $or: [
                                      {
                                        [`${draft ? "draft-" : ""}child_3-a8908_ci`]: {
                                          $ne: "yes"
                                        }
                                      },
                                      {
                                        [`${draft ? "draft-" : ""}child_3-a8908_ci_amount`]: {
                                          $ne: "over_25k"
                                        }
                                      }
                                    ]
                                  }
                                ]
                              }
                            ]
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            $or: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}child_4-a8908_ci_amount`]: "25k_or_less"
                                  }
                                ]
                              },
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}child_4-a8908_term_rider`]: "yes"
                                  },
                                  {
                                    $or: [
                                      {
                                        [`${draft ? "draft-" : ""}child_4-a8908_ci`]: {
                                          $ne: "yes"
                                        }
                                      },
                                      {
                                        [`${draft ? "draft-" : ""}child_4-a8908_ci_amount`]: {
                                          $ne: "over_25k"
                                        }
                                      }
                                    ]
                                  }
                                ]
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-a8908_child_family_history` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_child_family`,
      type: "multi_sub_form",
      title: "Family history",
      max: 4,
      button_text: "Add a family member",
      remove_text: "Remove",
      fields: [
        {
          id: "member",
          type: "radio_group",
          eim: hasEim("a8908_child_family_member", fragment_params),
          title: "Family member",
          options: [
            {
              value: "father",
              label: "Father"
            },
            {
              value: "mother",
              label: "Mother"
            },
            {
              value: "brothers",
              label: "Brothers"
            },
            {
              value: "sisters",
              label: "Sisters"
            }
          ],
          required: required,
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "related",
          type: "checkbox_group",
          eim: hasEim("a8908_child_family_related", fragment_params),
          title: "Biologically related to child",
          options: [
            {
              value: "child_1",
              label: "Child 1"
            },
            {
              value: "child_2",
              label: "Child 2"
            },
            {
              value: "child_3",
              label: "Child 3"
            },
            {
              value: "child_4",
              label: "Child 4"
            }
          ],
          required: required,
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "condition",
          type: "free_text_field",
          eim: hasEim("a8908_child_family_condition", fragment_params),
          label: "Conditions (full details)",
          required: required,
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "age_onset",
          type: "number_field",
          eim: hasEim("a8908_child_family_age_onset", fragment_params),
          label: "Age at onset",
          min: 0,
          max: 120,
          required: required,
          errors: {
            invalid_value: "Enter a valid number",
            field_required: "Required"
          }
        },
        {
          id: "age_living",
          type: "number_field",
          eim: hasEim("a8908_child_family_age_living", fragment_params),
          label: "Age if living",
          min: 0,
          max: 120,
          errors: {
            invalid_value: "Enter a valid number"
          }
        },
        {
          id: "age_death",
          type: "number_field",
          eim: hasEim("a8908_child_family_age_death", fragment_params),
          label: "Age at death",
          min: 0,
          max: 120,
          errors: {
            invalid_value: "Enter a valid number"
          }
        },
        {
          id: "cause_death",
          type: "free_text_field",
          eim: hasEim("a8908_child_family_cause_death", fragment_params),
          label: "Cause of death"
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
                $or: [
                  {
                    $or: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "1",
                                        "2",
                                        "3",
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_1-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "2",
                                        "3",
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_2-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "3",
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_3-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_4-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      }
                    ]
                  },
                  {
                    $or: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "1",
                                    "2",
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            $or: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}child_1-a8908_ci_amount`]: "25k_or_less"
                                  }
                                ]
                              },
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}child_1-a8908_term_rider`]: "yes"
                                  },
                                  {
                                    $or: [
                                      {
                                        [`${draft ? "draft-" : ""}child_1-a8908_ci`]: {
                                          $ne: "yes"
                                        }
                                      },
                                      {
                                        [`${draft ? "draft-" : ""}child_1-a8908_ci_amount`]: {
                                          $ne: "over_25k"
                                        }
                                      }
                                    ]
                                  }
                                ]
                              }
                            ]
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "2",
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            $or: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}child_2-a8908_ci_amount`]: "25k_or_less"
                                  }
                                ]
                              },
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}child_2-a8908_term_rider`]: "yes"
                                  },
                                  {
                                    $or: [
                                      {
                                        [`${draft ? "draft-" : ""}child_2-a8908_ci`]: {
                                          $ne: "yes"
                                        }
                                      },
                                      {
                                        [`${draft ? "draft-" : ""}child_2-a8908_ci_amount`]: {
                                          $ne: "over_25k"
                                        }
                                      }
                                    ]
                                  }
                                ]
                              }
                            ]
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            $or: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}child_3-a8908_ci_amount`]: "25k_or_less"
                                  }
                                ]
                              },
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}child_3-a8908_term_rider`]: "yes"
                                  },
                                  {
                                    $or: [
                                      {
                                        [`${draft ? "draft-" : ""}child_3-a8908_ci`]: {
                                          $ne: "yes"
                                        }
                                      },
                                      {
                                        [`${draft ? "draft-" : ""}child_3-a8908_ci_amount`]: {
                                          $ne: "over_25k"
                                        }
                                      }
                                    ]
                                  }
                                ]
                              }
                            ]
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            $or: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}child_4-a8908_ci_amount`]: "25k_or_less"
                                  }
                                ]
                              },
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}child_4-a8908_term_rider`]: "yes"
                                  },
                                  {
                                    $or: [
                                      {
                                        [`${draft ? "draft-" : ""}child_4-a8908_ci`]: {
                                          $ne: "yes"
                                        }
                                      },
                                      {
                                        [`${draft ? "draft-" : ""}child_4-a8908_ci_amount`]: {
                                          $ne: "over_25k"
                                        }
                                      }
                                    ]
                                  }
                                ]
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  }
                ]
              },
              {
                $and: [
                  {
                    $or: [
                      {
                        $or: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    $and: [
                                      {
                                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                      },
                                      {
                                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                                          $in: [
                                            "1",
                                            "2",
                                            "3",
                                            "4"
                                          ]
                                        }
                                      }
                                    ]
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_1-a8908_ci_amount`]: "over_25k"
                              }
                            ]
                          },
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    $and: [
                                      {
                                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                      },
                                      {
                                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                                          $in: [
                                            "2",
                                            "3",
                                            "4"
                                          ]
                                        }
                                      }
                                    ]
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_2-a8908_ci_amount`]: "over_25k"
                              }
                            ]
                          },
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    $and: [
                                      {
                                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                      },
                                      {
                                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                                          $in: [
                                            "3",
                                            "4"
                                          ]
                                        }
                                      }
                                    ]
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_3-a8908_ci_amount`]: "over_25k"
                              }
                            ]
                          },
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    $and: [
                                      {
                                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                      },
                                      {
                                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                                          $in: [
                                            "4"
                                          ]
                                        }
                                      }
                                    ]
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_4-a8908_ci_amount`]: "over_25k"
                              }
                            ]
                          }
                        ]
                      },
                      {
                        $or: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "1",
                                        "2",
                                        "3",
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                $or: [
                                  {
                                    $and: [
                                      {
                                        [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
                                      },
                                      {
                                        [`${draft ? "draft-" : ""}child_1-a8908_ci_amount`]: "25k_or_less"
                                      }
                                    ]
                                  },
                                  {
                                    $and: [
                                      {
                                        [`${draft ? "draft-" : ""}child_1-a8908_term_rider`]: "yes"
                                      },
                                      {
                                        $or: [
                                          {
                                            [`${draft ? "draft-" : ""}child_1-a8908_ci`]: {
                                              $ne: "yes"
                                            }
                                          },
                                          {
                                            [`${draft ? "draft-" : ""}child_1-a8908_ci_amount`]: {
                                              $ne: "over_25k"
                                            }
                                          }
                                        ]
                                      }
                                    ]
                                  }
                                ]
                              }
                            ]
                          },
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "2",
                                        "3",
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                $or: [
                                  {
                                    $and: [
                                      {
                                        [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
                                      },
                                      {
                                        [`${draft ? "draft-" : ""}child_2-a8908_ci_amount`]: "25k_or_less"
                                      }
                                    ]
                                  },
                                  {
                                    $and: [
                                      {
                                        [`${draft ? "draft-" : ""}child_2-a8908_term_rider`]: "yes"
                                      },
                                      {
                                        $or: [
                                          {
                                            [`${draft ? "draft-" : ""}child_2-a8908_ci`]: {
                                              $ne: "yes"
                                            }
                                          },
                                          {
                                            [`${draft ? "draft-" : ""}child_2-a8908_ci_amount`]: {
                                              $ne: "over_25k"
                                            }
                                          }
                                        ]
                                      }
                                    ]
                                  }
                                ]
                              }
                            ]
                          },
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "3",
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                $or: [
                                  {
                                    $and: [
                                      {
                                        [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
                                      },
                                      {
                                        [`${draft ? "draft-" : ""}child_3-a8908_ci_amount`]: "25k_or_less"
                                      }
                                    ]
                                  },
                                  {
                                    $and: [
                                      {
                                        [`${draft ? "draft-" : ""}child_3-a8908_term_rider`]: "yes"
                                      },
                                      {
                                        $or: [
                                          {
                                            [`${draft ? "draft-" : ""}child_3-a8908_ci`]: {
                                              $ne: "yes"
                                            }
                                          },
                                          {
                                            [`${draft ? "draft-" : ""}child_3-a8908_ci_amount`]: {
                                              $ne: "over_25k"
                                            }
                                          }
                                        ]
                                      }
                                    ]
                                  }
                                ]
                              }
                            ]
                          },
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                $or: [
                                  {
                                    $and: [
                                      {
                                        [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
                                      },
                                      {
                                        [`${draft ? "draft-" : ""}child_4-a8908_ci_amount`]: "25k_or_less"
                                      }
                                    ]
                                  },
                                  {
                                    $and: [
                                      {
                                        [`${draft ? "draft-" : ""}child_4-a8908_term_rider`]: "yes"
                                      },
                                      {
                                        $or: [
                                          {
                                            [`${draft ? "draft-" : ""}child_4-a8908_ci`]: {
                                              $ne: "yes"
                                            }
                                          },
                                          {
                                            [`${draft ? "draft-" : ""}child_4-a8908_ci_amount`]: {
                                              $ne: "over_25k"
                                            }
                                          }
                                        ]
                                      }
                                    ]
                                  }
                                ]
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  },
                  {
                    [`${draft ? "draft-" : ""}policy-a8908_child_family_history`]: "yes"
                  }
                ]
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required",
        generic_error: "Check the rows above"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-a8908_child_family` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_parent_under_40`,
      type: "radio_group",
      eim: hasEim("a8908_parent_under_40", fragment_params),
      title: "Is either parent under age 40? If so, complete the grandparents’ family history, as it applies to the children.",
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
                $or: [
                  {
                    $or: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "1",
                                        "2",
                                        "3",
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_1-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "2",
                                        "3",
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_2-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "3",
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_3-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_4-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      }
                    ]
                  },
                  {
                    $or: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "1",
                                    "2",
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            $or: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}child_1-a8908_ci_amount`]: "25k_or_less"
                                  }
                                ]
                              },
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}child_1-a8908_term_rider`]: "yes"
                                  },
                                  {
                                    $or: [
                                      {
                                        [`${draft ? "draft-" : ""}child_1-a8908_ci`]: {
                                          $ne: "yes"
                                        }
                                      },
                                      {
                                        [`${draft ? "draft-" : ""}child_1-a8908_ci_amount`]: {
                                          $ne: "over_25k"
                                        }
                                      }
                                    ]
                                  }
                                ]
                              }
                            ]
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "2",
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            $or: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}child_2-a8908_ci_amount`]: "25k_or_less"
                                  }
                                ]
                              },
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}child_2-a8908_term_rider`]: "yes"
                                  },
                                  {
                                    $or: [
                                      {
                                        [`${draft ? "draft-" : ""}child_2-a8908_ci`]: {
                                          $ne: "yes"
                                        }
                                      },
                                      {
                                        [`${draft ? "draft-" : ""}child_2-a8908_ci_amount`]: {
                                          $ne: "over_25k"
                                        }
                                      }
                                    ]
                                  }
                                ]
                              }
                            ]
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            $or: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}child_3-a8908_ci_amount`]: "25k_or_less"
                                  }
                                ]
                              },
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}child_3-a8908_term_rider`]: "yes"
                                  },
                                  {
                                    $or: [
                                      {
                                        [`${draft ? "draft-" : ""}child_3-a8908_ci`]: {
                                          $ne: "yes"
                                        }
                                      },
                                      {
                                        [`${draft ? "draft-" : ""}child_3-a8908_ci_amount`]: {
                                          $ne: "over_25k"
                                        }
                                      }
                                    ]
                                  }
                                ]
                              }
                            ]
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            $or: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}child_4-a8908_ci_amount`]: "25k_or_less"
                                  }
                                ]
                              },
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}child_4-a8908_term_rider`]: "yes"
                                  },
                                  {
                                    $or: [
                                      {
                                        [`${draft ? "draft-" : ""}child_4-a8908_ci`]: {
                                          $ne: "yes"
                                        }
                                      },
                                      {
                                        [`${draft ? "draft-" : ""}child_4-a8908_ci_amount`]: {
                                          $ne: "over_25k"
                                        }
                                      }
                                    ]
                                  }
                                ]
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  }
                ]
              },
              {
                $or: [
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "1",
                                    "2",
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_1-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "2",
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_2-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_3-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_4-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-a8908_parent_under_40` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_child_grandparents`,
      type: "multi_sub_form",
      title: "Grandparents’ family history",
      max: 5,
      button_text: "Add a family member",
      remove_text: "Remove",
      fields: [
        {
          id: "member",
          type: "radio_group",
          eim: hasEim("a8908_child_grandparents_member", fragment_params),
          title: "Family member",
          options: [
            {
              value: "maternal_grandmother",
              label: "Maternal grandmother"
            },
            {
              value: "maternal_grandfather",
              label: "Maternal grandfather"
            },
            {
              value: "paternal_grandmother",
              label: "Paternal grandmother"
            },
            {
              value: "paternal_grandfather",
              label: "Paternal grandfather"
            }
          ],
          required: true,
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "related",
          type: "checkbox_group",
          eim: hasEim("a8908_child_grandparents_related", fragment_params),
          title: "Biologically related to child",
          options: [
            {
              value: "child_1",
              label: "Child 1"
            },
            {
              value: "child_2",
              label: "Child 2"
            },
            {
              value: "child_3",
              label: "Child 3"
            },
            {
              value: "child_4",
              label: "Child 4"
            }
          ],
          required: true,
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "condition",
          type: "free_text_field",
          eim: hasEim("a8908_child_grandparents_condition", fragment_params),
          label: "Conditions (full details)",
          required: true,
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "age_onset",
          type: "number_field",
          eim: hasEim("a8908_child_grandparents_age_onset", fragment_params),
          label: "Age at onset",
          min: 0,
          max: 120,
          required: true,
          errors: {
            invalid_value: "Enter a valid number",
            field_required: "Required"
          }
        },
        {
          id: "age_living",
          type: "number_field",
          eim: hasEim("a8908_child_grandparents_age_living", fragment_params),
          label: "Age if living",
          min: 0,
          max: 120,
          errors: {
            invalid_value: "Enter a valid number"
          }
        },
        {
          id: "age_death",
          type: "number_field",
          eim: hasEim("a8908_child_grandparents_age_death", fragment_params),
          label: "Age at death",
          min: 0,
          max: 120,
          errors: {
            invalid_value: "Enter a valid number"
          }
        },
        {
          id: "cause_death",
          type: "free_text_field",
          eim: hasEim("a8908_child_grandparents_cause_death", fragment_params),
          label: "Cause of death"
        }
      ],
      required: false,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                $or: [
                  {
                    $or: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "1",
                                        "2",
                                        "3",
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_1-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "2",
                                        "3",
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_2-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "3",
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_3-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_4-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      }
                    ]
                  },
                  {
                    $or: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "1",
                                    "2",
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            $or: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}child_1-a8908_ci_amount`]: "25k_or_less"
                                  }
                                ]
                              },
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}child_1-a8908_term_rider`]: "yes"
                                  },
                                  {
                                    $or: [
                                      {
                                        [`${draft ? "draft-" : ""}child_1-a8908_ci`]: {
                                          $ne: "yes"
                                        }
                                      },
                                      {
                                        [`${draft ? "draft-" : ""}child_1-a8908_ci_amount`]: {
                                          $ne: "over_25k"
                                        }
                                      }
                                    ]
                                  }
                                ]
                              }
                            ]
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "2",
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            $or: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}child_2-a8908_ci_amount`]: "25k_or_less"
                                  }
                                ]
                              },
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}child_2-a8908_term_rider`]: "yes"
                                  },
                                  {
                                    $or: [
                                      {
                                        [`${draft ? "draft-" : ""}child_2-a8908_ci`]: {
                                          $ne: "yes"
                                        }
                                      },
                                      {
                                        [`${draft ? "draft-" : ""}child_2-a8908_ci_amount`]: {
                                          $ne: "over_25k"
                                        }
                                      }
                                    ]
                                  }
                                ]
                              }
                            ]
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            $or: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}child_3-a8908_ci_amount`]: "25k_or_less"
                                  }
                                ]
                              },
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}child_3-a8908_term_rider`]: "yes"
                                  },
                                  {
                                    $or: [
                                      {
                                        [`${draft ? "draft-" : ""}child_3-a8908_ci`]: {
                                          $ne: "yes"
                                        }
                                      },
                                      {
                                        [`${draft ? "draft-" : ""}child_3-a8908_ci_amount`]: {
                                          $ne: "over_25k"
                                        }
                                      }
                                    ]
                                  }
                                ]
                              }
                            ]
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            $or: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}child_4-a8908_ci_amount`]: "25k_or_less"
                                  }
                                ]
                              },
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}child_4-a8908_term_rider`]: "yes"
                                  },
                                  {
                                    $or: [
                                      {
                                        [`${draft ? "draft-" : ""}child_4-a8908_ci`]: {
                                          $ne: "yes"
                                        }
                                      },
                                      {
                                        [`${draft ? "draft-" : ""}child_4-a8908_ci_amount`]: {
                                          $ne: "over_25k"
                                        }
                                      }
                                    ]
                                  }
                                ]
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  }
                ]
              },
              {
                $and: [
                  {
                    $or: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "1",
                                        "2",
                                        "3",
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_1-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "2",
                                        "3",
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_2-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "3",
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_3-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_4-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      }
                    ]
                  },
                  {
                    [`${draft ? "draft-" : ""}policy-a8908_parent_under_40`]: "yes"
                  }
                ]
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-a8908_child_grandparents` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_child_details`,
      type: "multi_sub_form",
      title: "More details for yes answers",
      max: 9,
      button_text: "Add details",
      remove_text: "Remove",
      fields: [
        {
          id: "which_child",
          type: "radio_group",
          eim: hasEim("a8908_child_details_which_child", fragment_params),
          title: "Which child",
          options: [
            {
              value: "child_1",
              label: "Child 1"
            },
            {
              value: "child_2",
              label: "Child 2"
            },
            {
              value: "child_3",
              label: "Child 3"
            },
            {
              value: "child_4",
              label: "Child 4"
            }
          ],
          required: true,
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "question_number",
          type: "free_text_field",
          eim: hasEim("a8908_child_details_question_number", fragment_params),
          label: "Question number",
          required: true,
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "details",
          type: "free_text_field",
          eim: hasEim("a8908_child_details_details", fragment_params),
          label: "Details",
          required: true,
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "which_child_10",
          type: "radio_group",
          eim: hasEim("a8908_child_details_which_child_10", fragment_params),
          title: "Which child (10)",
          options: [
            {
              value: "child_1",
              label: "Child 1"
            },
            {
              value: "child_2",
              label: "Child 2"
            },
            {
              value: "child_3",
              label: "Child 3"
            },
            {
              value: "child_4",
              label: "Child 4"
            }
          ],
          required: true,
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "question_number_10",
          type: "free_text_field",
          eim: hasEim("a8908_child_details_question_number_10", fragment_params),
          label: "Question number (10)",
          required: true,
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "details_10",
          type: "free_text_field",
          eim: hasEim("a8908_child_details_details_10", fragment_params),
          label: "Details (10)",
          required: true,
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "which_child_11",
          type: "radio_group",
          eim: hasEim("a8908_child_details_which_child_11", fragment_params),
          title: "Which child (11)",
          options: [
            {
              value: "child_1",
              label: "Child 1"
            },
            {
              value: "child_2",
              label: "Child 2"
            },
            {
              value: "child_3",
              label: "Child 3"
            },
            {
              value: "child_4",
              label: "Child 4"
            }
          ],
          required: true,
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "question_number_11",
          type: "free_text_field",
          eim: hasEim("a8908_child_details_question_number_11", fragment_params),
          label: "Question number (11)",
          required: true,
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "details_11",
          type: "free_text_field",
          eim: hasEim("a8908_child_details_details_11", fragment_params),
          label: "Details (11)",
          required: true,
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "which_child_12",
          type: "radio_group",
          eim: hasEim("a8908_child_details_which_child_12", fragment_params),
          title: "Which child (12)",
          options: [
            {
              value: "child_1",
              label: "Child 1"
            },
            {
              value: "child_2",
              label: "Child 2"
            },
            {
              value: "child_3",
              label: "Child 3"
            },
            {
              value: "child_4",
              label: "Child 4"
            }
          ],
          required: true,
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "question_number_12",
          type: "free_text_field",
          eim: hasEim("a8908_child_details_question_number_12", fragment_params),
          label: "Question number (12)",
          required: true,
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "details_12",
          type: "free_text_field",
          eim: hasEim("a8908_child_details_details_12", fragment_params),
          label: "Details (12)",
          required: true,
          errors: {
            field_required: "Required"
          }
        }
      ],
      required: false,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                $or: [
                  {
                    $or: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "1",
                                        "2",
                                        "3",
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_1-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "2",
                                        "3",
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_2-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "3",
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_3-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_4-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      }
                    ]
                  },
                  {
                    $or: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "1",
                                    "2",
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            $or: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}child_1-a8908_ci_amount`]: "25k_or_less"
                                  }
                                ]
                              },
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}child_1-a8908_term_rider`]: "yes"
                                  },
                                  {
                                    $or: [
                                      {
                                        [`${draft ? "draft-" : ""}child_1-a8908_ci`]: {
                                          $ne: "yes"
                                        }
                                      },
                                      {
                                        [`${draft ? "draft-" : ""}child_1-a8908_ci_amount`]: {
                                          $ne: "over_25k"
                                        }
                                      }
                                    ]
                                  }
                                ]
                              }
                            ]
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "2",
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            $or: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}child_2-a8908_ci_amount`]: "25k_or_less"
                                  }
                                ]
                              },
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}child_2-a8908_term_rider`]: "yes"
                                  },
                                  {
                                    $or: [
                                      {
                                        [`${draft ? "draft-" : ""}child_2-a8908_ci`]: {
                                          $ne: "yes"
                                        }
                                      },
                                      {
                                        [`${draft ? "draft-" : ""}child_2-a8908_ci_amount`]: {
                                          $ne: "over_25k"
                                        }
                                      }
                                    ]
                                  }
                                ]
                              }
                            ]
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            $or: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}child_3-a8908_ci_amount`]: "25k_or_less"
                                  }
                                ]
                              },
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}child_3-a8908_term_rider`]: "yes"
                                  },
                                  {
                                    $or: [
                                      {
                                        [`${draft ? "draft-" : ""}child_3-a8908_ci`]: {
                                          $ne: "yes"
                                        }
                                      },
                                      {
                                        [`${draft ? "draft-" : ""}child_3-a8908_ci_amount`]: {
                                          $ne: "over_25k"
                                        }
                                      }
                                    ]
                                  }
                                ]
                              }
                            ]
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            $or: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}child_4-a8908_ci_amount`]: "25k_or_less"
                                  }
                                ]
                              },
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}child_4-a8908_term_rider`]: "yes"
                                  },
                                  {
                                    $or: [
                                      {
                                        [`${draft ? "draft-" : ""}child_4-a8908_ci`]: {
                                          $ne: "yes"
                                        }
                                      },
                                      {
                                        [`${draft ? "draft-" : ""}child_4-a8908_ci_amount`]: {
                                          $ne: "over_25k"
                                        }
                                      }
                                    ]
                                  }
                                ]
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  }
                ]
              },
              {
                $or: [
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "1",
                                    "2",
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_1-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "2",
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_2-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_3-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${draft ? "draft-" : ""}child_4-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-a8908_child_details` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_children_purposes`,
      type: "checkbox_group",
      eim: hasEim("a8908_children_purposes", fragment_params),
      title: "Why are you applying for this insurance for the children? Check all that apply:",
      options: [
        {
          value: "financial_plan",
          label: "As part of an overall financial plan"
        },
        {
          value: "preserve_insurability",
          label: "Preserve the children’s insurability"
        },
        {
          value: "family_protection",
          label: "Family protection"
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
                $or: [
                  {
                    $or: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "1",
                                        "2",
                                        "3",
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_1-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "2",
                                        "3",
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_2-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "3",
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_3-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_4-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      }
                    ]
                  },
                  {
                    $or: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "1",
                                    "2",
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            $or: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}child_1-a8908_ci_amount`]: "25k_or_less"
                                  }
                                ]
                              },
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}child_1-a8908_term_rider`]: "yes"
                                  },
                                  {
                                    $or: [
                                      {
                                        [`${draft ? "draft-" : ""}child_1-a8908_ci`]: {
                                          $ne: "yes"
                                        }
                                      },
                                      {
                                        [`${draft ? "draft-" : ""}child_1-a8908_ci_amount`]: {
                                          $ne: "over_25k"
                                        }
                                      }
                                    ]
                                  }
                                ]
                              }
                            ]
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "2",
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            $or: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}child_2-a8908_ci_amount`]: "25k_or_less"
                                  }
                                ]
                              },
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}child_2-a8908_term_rider`]: "yes"
                                  },
                                  {
                                    $or: [
                                      {
                                        [`${draft ? "draft-" : ""}child_2-a8908_ci`]: {
                                          $ne: "yes"
                                        }
                                      },
                                      {
                                        [`${draft ? "draft-" : ""}child_2-a8908_ci_amount`]: {
                                          $ne: "over_25k"
                                        }
                                      }
                                    ]
                                  }
                                ]
                              }
                            ]
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            $or: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}child_3-a8908_ci_amount`]: "25k_or_less"
                                  }
                                ]
                              },
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}child_3-a8908_term_rider`]: "yes"
                                  },
                                  {
                                    $or: [
                                      {
                                        [`${draft ? "draft-" : ""}child_3-a8908_ci`]: {
                                          $ne: "yes"
                                        }
                                      },
                                      {
                                        [`${draft ? "draft-" : ""}child_3-a8908_ci_amount`]: {
                                          $ne: "over_25k"
                                        }
                                      }
                                    ]
                                  }
                                ]
                              }
                            ]
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            $or: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}child_4-a8908_ci_amount`]: "25k_or_less"
                                  }
                                ]
                              },
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}child_4-a8908_term_rider`]: "yes"
                                  },
                                  {
                                    $or: [
                                      {
                                        [`${draft ? "draft-" : ""}child_4-a8908_ci`]: {
                                          $ne: "yes"
                                        }
                                      },
                                      {
                                        [`${draft ? "draft-" : ""}child_4-a8908_ci_amount`]: {
                                          $ne: "over_25k"
                                        }
                                      }
                                    ]
                                  }
                                ]
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  }
                ]
              },
              {
                $or: [
                  {
                    $or: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "1",
                                        "2",
                                        "3",
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_1-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "2",
                                        "3",
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_2-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "3",
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_3-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_4-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      }
                    ]
                  },
                  {
                    $or: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "1",
                                    "2",
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            $or: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}child_1-a8908_ci_amount`]: "25k_or_less"
                                  }
                                ]
                              },
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}child_1-a8908_term_rider`]: "yes"
                                  },
                                  {
                                    $or: [
                                      {
                                        [`${draft ? "draft-" : ""}child_1-a8908_ci`]: {
                                          $ne: "yes"
                                        }
                                      },
                                      {
                                        [`${draft ? "draft-" : ""}child_1-a8908_ci_amount`]: {
                                          $ne: "over_25k"
                                        }
                                      }
                                    ]
                                  }
                                ]
                              }
                            ]
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "2",
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            $or: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}child_2-a8908_ci_amount`]: "25k_or_less"
                                  }
                                ]
                              },
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}child_2-a8908_term_rider`]: "yes"
                                  },
                                  {
                                    $or: [
                                      {
                                        [`${draft ? "draft-" : ""}child_2-a8908_ci`]: {
                                          $ne: "yes"
                                        }
                                      },
                                      {
                                        [`${draft ? "draft-" : ""}child_2-a8908_ci_amount`]: {
                                          $ne: "over_25k"
                                        }
                                      }
                                    ]
                                  }
                                ]
                              }
                            ]
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            $or: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}child_3-a8908_ci_amount`]: "25k_or_less"
                                  }
                                ]
                              },
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}child_3-a8908_term_rider`]: "yes"
                                  },
                                  {
                                    $or: [
                                      {
                                        [`${draft ? "draft-" : ""}child_3-a8908_ci`]: {
                                          $ne: "yes"
                                        }
                                      },
                                      {
                                        [`${draft ? "draft-" : ""}child_3-a8908_ci_amount`]: {
                                          $ne: "over_25k"
                                        }
                                      }
                                    ]
                                  }
                                ]
                              }
                            ]
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            $or: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}child_4-a8908_ci_amount`]: "25k_or_less"
                                  }
                                ]
                              },
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}child_4-a8908_term_rider`]: "yes"
                                  },
                                  {
                                    $or: [
                                      {
                                        [`${draft ? "draft-" : ""}child_4-a8908_ci`]: {
                                          $ne: "yes"
                                        }
                                      },
                                      {
                                        [`${draft ? "draft-" : ""}child_4-a8908_ci_amount`]: {
                                          $ne: "over_25k"
                                        }
                                      }
                                    ]
                                  }
                                ]
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-a8908_children_purposes` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_children_purposes_other`,
      type: "free_text_field",
      eim: hasEim("a8908_children_purposes_other", fragment_params),
      label: "Other purpose (specify)",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                $or: [
                  {
                    $or: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "1",
                                        "2",
                                        "3",
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_1-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "2",
                                        "3",
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_2-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "3",
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_3-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${draft ? "draft-" : ""}child_4-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      }
                    ]
                  },
                  {
                    $or: [
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "1",
                                    "2",
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            $or: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}child_1-a8908_ci_amount`]: "25k_or_less"
                                  }
                                ]
                              },
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}child_1-a8908_term_rider`]: "yes"
                                  },
                                  {
                                    $or: [
                                      {
                                        [`${draft ? "draft-" : ""}child_1-a8908_ci`]: {
                                          $ne: "yes"
                                        }
                                      },
                                      {
                                        [`${draft ? "draft-" : ""}child_1-a8908_ci_amount`]: {
                                          $ne: "over_25k"
                                        }
                                      }
                                    ]
                                  }
                                ]
                              }
                            ]
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "2",
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            $or: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}child_2-a8908_ci_amount`]: "25k_or_less"
                                  }
                                ]
                              },
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}child_2-a8908_term_rider`]: "yes"
                                  },
                                  {
                                    $or: [
                                      {
                                        [`${draft ? "draft-" : ""}child_2-a8908_ci`]: {
                                          $ne: "yes"
                                        }
                                      },
                                      {
                                        [`${draft ? "draft-" : ""}child_2-a8908_ci_amount`]: {
                                          $ne: "over_25k"
                                        }
                                      }
                                    ]
                                  }
                                ]
                              }
                            ]
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "3",
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            $or: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}child_3-a8908_ci_amount`]: "25k_or_less"
                                  }
                                ]
                              },
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}child_3-a8908_term_rider`]: "yes"
                                  },
                                  {
                                    $or: [
                                      {
                                        [`${draft ? "draft-" : ""}child_3-a8908_ci`]: {
                                          $ne: "yes"
                                        }
                                      },
                                      {
                                        [`${draft ? "draft-" : ""}child_3-a8908_ci_amount`]: {
                                          $ne: "over_25k"
                                        }
                                      }
                                    ]
                                  }
                                ]
                              }
                            ]
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: [
                                    "4"
                                  ]
                                }
                              }
                            ]
                          },
                          {
                            $or: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}child_4-a8908_ci_amount`]: "25k_or_less"
                                  }
                                ]
                              },
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}child_4-a8908_term_rider`]: "yes"
                                  },
                                  {
                                    $or: [
                                      {
                                        [`${draft ? "draft-" : ""}child_4-a8908_ci`]: {
                                          $ne: "yes"
                                        }
                                      },
                                      {
                                        [`${draft ? "draft-" : ""}child_4-a8908_ci_amount`]: {
                                          $ne: "over_25k"
                                        }
                                      }
                                    ]
                                  }
                                ]
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  }
                ]
              },
              {
                $and: [
                  {
                    $or: [
                      {
                        $or: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    $and: [
                                      {
                                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                      },
                                      {
                                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                                          $in: [
                                            "1",
                                            "2",
                                            "3",
                                            "4"
                                          ]
                                        }
                                      }
                                    ]
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_1-a8908_ci_amount`]: "over_25k"
                              }
                            ]
                          },
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    $and: [
                                      {
                                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                      },
                                      {
                                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                                          $in: [
                                            "2",
                                            "3",
                                            "4"
                                          ]
                                        }
                                      }
                                    ]
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_2-a8908_ci_amount`]: "over_25k"
                              }
                            ]
                          },
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    $and: [
                                      {
                                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                      },
                                      {
                                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                                          $in: [
                                            "3",
                                            "4"
                                          ]
                                        }
                                      }
                                    ]
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_3-a8908_ci_amount`]: "over_25k"
                              }
                            ]
                          },
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    $and: [
                                      {
                                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                      },
                                      {
                                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                                          $in: [
                                            "4"
                                          ]
                                        }
                                      }
                                    ]
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
                                  }
                                ]
                              },
                              {
                                [`${draft ? "draft-" : ""}child_4-a8908_ci_amount`]: "over_25k"
                              }
                            ]
                          }
                        ]
                      },
                      {
                        $or: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "1",
                                        "2",
                                        "3",
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                $or: [
                                  {
                                    $and: [
                                      {
                                        [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
                                      },
                                      {
                                        [`${draft ? "draft-" : ""}child_1-a8908_ci_amount`]: "25k_or_less"
                                      }
                                    ]
                                  },
                                  {
                                    $and: [
                                      {
                                        [`${draft ? "draft-" : ""}child_1-a8908_term_rider`]: "yes"
                                      },
                                      {
                                        $or: [
                                          {
                                            [`${draft ? "draft-" : ""}child_1-a8908_ci`]: {
                                              $ne: "yes"
                                            }
                                          },
                                          {
                                            [`${draft ? "draft-" : ""}child_1-a8908_ci_amount`]: {
                                              $ne: "over_25k"
                                            }
                                          }
                                        ]
                                      }
                                    ]
                                  }
                                ]
                              }
                            ]
                          },
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "2",
                                        "3",
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                $or: [
                                  {
                                    $and: [
                                      {
                                        [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
                                      },
                                      {
                                        [`${draft ? "draft-" : ""}child_2-a8908_ci_amount`]: "25k_or_less"
                                      }
                                    ]
                                  },
                                  {
                                    $and: [
                                      {
                                        [`${draft ? "draft-" : ""}child_2-a8908_term_rider`]: "yes"
                                      },
                                      {
                                        $or: [
                                          {
                                            [`${draft ? "draft-" : ""}child_2-a8908_ci`]: {
                                              $ne: "yes"
                                            }
                                          },
                                          {
                                            [`${draft ? "draft-" : ""}child_2-a8908_ci_amount`]: {
                                              $ne: "over_25k"
                                            }
                                          }
                                        ]
                                      }
                                    ]
                                  }
                                ]
                              }
                            ]
                          },
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "3",
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                $or: [
                                  {
                                    $and: [
                                      {
                                        [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
                                      },
                                      {
                                        [`${draft ? "draft-" : ""}child_3-a8908_ci_amount`]: "25k_or_less"
                                      }
                                    ]
                                  },
                                  {
                                    $and: [
                                      {
                                        [`${draft ? "draft-" : ""}child_3-a8908_term_rider`]: "yes"
                                      },
                                      {
                                        $or: [
                                          {
                                            [`${draft ? "draft-" : ""}child_3-a8908_ci`]: {
                                              $ne: "yes"
                                            }
                                          },
                                          {
                                            [`${draft ? "draft-" : ""}child_3-a8908_ci_amount`]: {
                                              $ne: "over_25k"
                                            }
                                          }
                                        ]
                                      }
                                    ]
                                  }
                                ]
                              }
                            ]
                          },
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                                  },
                                  {
                                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                                      $in: [
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                $or: [
                                  {
                                    $and: [
                                      {
                                        [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
                                      },
                                      {
                                        [`${draft ? "draft-" : ""}child_4-a8908_ci_amount`]: "25k_or_less"
                                      }
                                    ]
                                  },
                                  {
                                    $and: [
                                      {
                                        [`${draft ? "draft-" : ""}child_4-a8908_term_rider`]: "yes"
                                      },
                                      {
                                        $or: [
                                          {
                                            [`${draft ? "draft-" : ""}child_4-a8908_ci`]: {
                                              $ne: "yes"
                                            }
                                          },
                                          {
                                            [`${draft ? "draft-" : ""}child_4-a8908_ci_amount`]: {
                                              $ne: "over_25k"
                                            }
                                          }
                                        ]
                                      }
                                    ]
                                  }
                                ]
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  },
                  {
                    [`${draft ? "draft-" : ""}policy-a8908_children_purposes.other`]: "other"
                  }
                ]
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 80,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-a8908_children_purposes_other` }] : undefined,
      editable: is_client ? true : undefined
    }
  ].filter(({ should_compile }) => should_compile || should_compile === undefined);

  removeShouldCompile(fields);
  return applyDisplayIf(fields, display_if);
};
