/**
 * Family history (17-8921 8.x, 17-8908 14.68 to 14.71).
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
      id: `${prefix}-family_history_before_65`,
      type: "radio_group",
      eim: hasEim("family_history_before_65", fragment_params),
      title: "Has anyone in your biological family (father, mother, brothers or sisters) had heart disease, cancer or stroke before age 65?",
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
            $not: {
              [`${prefix}-full_medical_exam`]: "yes"
            }
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-family_history_before_65` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-family_history_under_70`,
      type: "radio_group",
      eim: hasEim("family_history_under_70", fragment_params),
      title: "Has anyone in your biological family (father, mother, brothers or sisters) under age 70 ever been diagnosed with the following? • Alzheimer’s disease • Amyotrophic lateral sclerosis (ALS or Lou Gehrig’s disease) • Chronic kidney disease • Dementia • Diabetes • Huntington’s chorea • Motor neuron disease • Multiple sclerosis • Parkinson’s disease • Polycystic kidney disease • Any other hereditary disease or disorder?",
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
            $not: {
              [`${prefix}-full_medical_exam`]: "yes"
            }
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-family_history_under_70` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-family_history`,
      type: "multi_sub_form",
      title: "Details of your biological family health history (complete for all yes answers above)",
      max: 3,
      button_text: "Add a family member",
      remove_text: "Remove",
      fields: [
        {
          id: "relative",
          type: "radio_group",
          eim: hasEim("family_history_relative", fragment_params),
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
          eim: hasEim("family_history_age_diagnosed", fragment_params),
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
          eim: hasEim("family_history_condition", fragment_params),
          label: "Description of the condition",
          required: required,
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "current_age",
          type: "number_field",
          eim: hasEim("family_history_current_age", fragment_params),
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
          eim: hasEim("family_history_death_details", fragment_params),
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
                $not: {
                  [`${prefix}-full_medical_exam`]: "yes"
                }
              },
              {
                $or: [
                  {
                    [`${prefix}-family_history_before_65`]: "yes"
                  },
                  {
                    [`${prefix}-family_history_under_70`]: "yes"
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-family_history` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_68`,
      type: "radio_group",
      eim: hasEim("a8908_14_68", fragment_params),
      title: "Have any of your immediate family members (father, mother, brothers or sisters) had any of the following: heart disease, cancer (specify type), stroke, high blood pressure, elevated cholesterol, diabetes (specify type 1 or 2), kidney disease, Huntington’s chorea, polycystic kidney disease, amyotrophic lateral sclerosis (ALS or Lou Gehrig’s disease), motor neuron disease, Parkinson’s disease, multiple sclerosis, Alzheimer’s disease, dementia",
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
            "context.application_form": "17-8908"
          },
          {
            $not: {
              [`${prefix}-a8908_14_55`]: "yes"
            }
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_68` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_69`,
      type: "radio_group",
      eim: hasEim("a8908_14_69", fragment_params),
      title: "If yes to family history of breast or ovarian cancer above, have you seen a healthcare provider for a breast examination, mammogram or other form of surveillance?",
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
            $not: {
              [`${prefix}-a8908_14_55`]: "yes"
            }
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_69` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_69_details`,
      type: "free_text_field",
      eim: hasEim("a8908_14_69_details", fragment_params),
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
                $not: {
                  [`${prefix}-a8908_14_55`]: "yes"
                }
              },
              {
                [`${prefix}-a8908_14_69`]: "yes"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 75,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_69_details` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_70`,
      type: "radio_group",
      eim: hasEim("a8908_14_70", fragment_params),
      title: "If yes to family history of colon cancer above, have you had a colonoscopy?",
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
            $not: {
              [`${prefix}-a8908_14_55`]: "yes"
            }
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_70` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_70_details`,
      type: "free_text_field",
      eim: hasEim("a8908_14_70_details", fragment_params),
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
                $not: {
                  [`${prefix}-a8908_14_55`]: "yes"
                }
              },
              {
                [`${prefix}-a8908_14_70`]: "yes"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 75,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_70_details` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_family_14_71`,
      type: "multi_sub_form",
      title: "Details of family history",
      max: 5,
      button_text: "Add a row",
      remove_text: "Remove",
      fields: [
        {
          id: "family_member",
          type: "radio_group",
          eim: hasEim("a8908_family_14_71_family_member", fragment_params),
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
          id: "age_at_onset",
          type: "free_text_field",
          eim: hasEim("a8908_family_14_71_age_at_onset", fragment_params),
          label: "Age at onset",
          required: required,
          errors: {
            field_required: "Required"
          },
          max_length: 6
        },
        {
          id: "conditions_full_details",
          type: "free_text_field",
          eim: hasEim("a8908_family_14_71_conditions_full_details", fragment_params),
          label: "Conditions/full details",
          required: required,
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "age_if_living",
          type: "free_text_field",
          eim: hasEim("a8908_family_14_71_age_if_living", fragment_params),
          label: "Age if living",
          max_length: 6
        },
        {
          id: "cause_of_death",
          type: "free_text_field",
          eim: hasEim("a8908_family_14_71_cause_of_death", fragment_params),
          label: "Cause of death"
        },
        {
          id: "age_at_death",
          type: "free_text_field",
          eim: hasEim("a8908_family_14_71_age_at_death", fragment_params),
          label: "Age at death",
          max_length: 6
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
                $not: {
                  [`${prefix}-a8908_14_55`]: "yes"
                }
              },
              {
                [`${prefix}-a8908_14_68`]: "yes"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required",
        generic_error: "Check the rows above"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_family_14_71` }] : undefined,
      editable: is_client ? true : undefined
    }
  ].filter(({ should_compile }) => should_compile || should_compile === undefined);

  removeShouldCompile(fields);
  return applyDisplayIf(fields, display_if);
};
