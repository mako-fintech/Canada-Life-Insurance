/**
 * Build, height and weight, exams and the healthcare provider.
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
      id: `${prefix}-provider_heading`,
      type: "form_paragraph",
      value: "Healthcare provider details",
      style: "background: #D5E8F9; padding: 8px; border-radius: 4px; border-left: 3px solid #2D8DE2; margin-bottom: 12px; display: inline-block; font-weight: bold; font-size: 14px;",
      display_if: {
        "context.application_form": "17-8921"
      }
    },
    {
      id: `${prefix}-provider_kind`,
      type: "radio_group",
      eim: hasEim("provider_kind", fragment_params),
      title: "Is your regular healthcare provider a person or a clinic?",
      options: [
        {
          value: "person",
          label: "A healthcare provider (person)"
        },
        {
          value: "clinic",
          label: "A clinic"
        }
      ],
      required: required,
      errors: {
        field_required: "Required"
      },
      display_if: {
        "context.application_form": "17-8921"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-provider_kind` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-provider_person_name`,
      type: "name_field",
      eim: hasEim("provider_person_name", fragment_params),
      title: "Full name of your regular healthcare provider",
      label: {
        first_name: "First name",
        last_name: "Last name"
      },
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            [`${prefix}-provider_kind`]: "person"
          }
        ]
      },
      errors: {
        first_name_required: "Required",
        last_name_required: "Required",
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-provider_person_name` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-provider_clinic_name`,
      type: "free_text_field",
      eim: hasEim("provider_clinic_name", fragment_params),
      label: "Name of the clinic you visit",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            [`${prefix}-provider_kind`]: "clinic"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 87,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-provider_clinic_name` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-provider_type`,
      type: "radio_group",
      eim: hasEim("provider_type", fragment_params),
      title: "Type of healthcare provider",
      options: [
        {
          value: "physician",
          label: "Physician"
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
        "context.application_form": "17-8921"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-provider_type` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-provider_type_other`,
      type: "free_text_field",
      eim: hasEim("provider_type_other", fragment_params),
      label: "Other type (specify)",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            [`${prefix}-provider_type`]: "other"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 72,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-provider_type_other` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-provider_address`,
      type: "address_field",
      eim: hasEim("provider_address", fragment_params),
      title: "Address",
      required: required,
      errors: {
        field_required: "Required"
      },
      display_if: {
        "context.application_form": "17-8921"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-provider_address` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-provider_address_line`,
      type: "iframe_loader",
      src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
      height: "0px",
      input_mapping: {
        address: `${prefix}-provider_address`
      },
      meta_data: {
        onRegistered: "inputData = inputData || {}; var a = inputData.address || {}; var num = [a.unit_number, a.building_number].filter(function (x) { return !!x; }).join('-'); var line = [num, a.street_name].filter(function (x) { return !!x; }).join(' '); return line || null;",
        onUpdated: "inputData = inputData || {}; var a = inputData.address || {}; var num = [a.unit_number, a.building_number].filter(function (x) { return !!x; }).join('-'); var line = [num, a.street_name].filter(function (x) { return !!x; }).join(' '); return line || null;"
      },
      display_if: {
        "context.application_form": "17-8921"
      }
    },
    {
      id: `${prefix}-provider_phone`,
      type: "phone_field",
      eim: hasEim("provider_phone", fragment_params),
      label: "Phone number",
      required: required,
      errors: {
        invalid_phone: "Enter a valid phone number",
        field_required: "Required"
      },
      display_if: {
        "context.application_form": "17-8921"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-provider_phone` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-last_visit_heading`,
      type: "form_paragraph",
      value: "Tell us about your last visit to a healthcare provider",
      style: "background: #D5E8F9; padding: 8px; border-radius: 4px; border-left: 3px solid #2D8DE2; margin-bottom: 12px; display: inline-block; font-weight: bold; font-size: 14px;",
      display_if: {
        "context.application_form": "17-8921"
      }
    },
    {
      id: `${prefix}-last_visit`,
      type: "free_text_field",
      eim: hasEim("last_visit", fragment_params),
      label: "When was your last visit?",
      required: required,
      errors: {
        field_required: "Required"
      },
      max_length: 41,
      display_if: {
        "context.application_form": "17-8921"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-last_visit` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-last_visit_reason`,
      type: "free_text_field",
      eim: hasEim("last_visit_reason", fragment_params),
      label: "Reason you visited",
      required: required,
      errors: {
        field_required: "Required"
      },
      max_length: 40,
      display_if: {
        "context.application_form": "17-8921"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-last_visit_reason` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-last_visit_details`,
      type: "free_text_field",
      eim: hasEim("last_visit_details", fragment_params),
      label: "State the tests, results, and treatment",
      required: required,
      errors: {
        field_required: "Required"
      },
      max_length: 87,
      display_if: {
        "context.application_form": "17-8921"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-last_visit_details` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-full_medical_exam`,
      type: "radio_group",
      eim: hasEim("full_medical_exam", fragment_params),
      title: "Is a full paramedical or medical examination for age and amount being completed?",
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
      display_if: is_client ? {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            "context.advisor_or_client_driven": {
              $ne: "client_led"
            }
          }
        ]
      } : {
        "context.application_form": "17-8921"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-full_medical_exam` }] : undefined,
      editable: is_client ? false : undefined
    },
    {
      id: `${prefix}-build_heading`,
      type: "form_paragraph",
      value: "Height and weight",
      style: "background: #D5E8F9; padding: 8px; border-radius: 4px; border-left: 3px solid #2D8DE2; margin-bottom: 12px; display: inline-block; font-weight: bold; font-size: 14px;",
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
      }
    },
    {
      id: `${prefix}-measurement_units`,
      type: "radio_group",
      eim: hasEim("measurement_units", fragment_params),
      title: "How would you like to give your height and weight?",
      options: [
        {
          value: "imperial",
          label: "Feet, inches and pounds"
        },
        {
          value: "metric",
          label: "Centimetres and kilograms"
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-measurement_units` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-height_feet`,
      type: "number_field",
      eim: hasEim("height_feet", fragment_params),
      label: "Height: feet",
      min: 0,
      max: 8,
      required: required,
      display_if: {
        $or: [
          {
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
                    [`${prefix}-measurement_units`]: "imperial"
                  }
                ]
              }
            ]
          },
          {
            $and: [
              {
                "context.application_form": "17-8908"
              },
              {
                [`${prefix}-a8908_units`]: "imperial"
              }
            ]
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid number",
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-height_feet` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-height_inches`,
      type: "number_field",
      eim: hasEim("height_inches", fragment_params),
      label: "Height: inches",
      min: 0,
      max: 11,
      required: required,
      display_if: {
        $or: [
          {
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
                    [`${prefix}-measurement_units`]: "imperial"
                  }
                ]
              }
            ]
          },
          {
            $and: [
              {
                "context.application_form": "17-8908"
              },
              {
                [`${prefix}-a8908_units`]: "imperial"
              }
            ]
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid number",
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-height_inches` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-weight_lb`,
      type: "number_field",
      eim: hasEim("weight_lb", fragment_params),
      label: "Weight: pounds",
      min: 0,
      max: 1000,
      required: required,
      display_if: {
        $or: [
          {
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
                    [`${prefix}-measurement_units`]: "imperial"
                  }
                ]
              }
            ]
          },
          {
            $and: [
              {
                "context.application_form": "17-8908"
              },
              {
                [`${prefix}-a8908_units`]: "imperial"
              }
            ]
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid number",
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-weight_lb` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-height_cm`,
      type: "number_field",
      eim: hasEim("height_cm", fragment_params),
      label: "Height: centimetres",
      min: 0,
      max: 260,
      required: required,
      display_if: {
        $or: [
          {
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
                    [`${prefix}-measurement_units`]: "metric"
                  }
                ]
              }
            ]
          },
          {
            $and: [
              {
                "context.application_form": "17-8908"
              },
              {
                [`${prefix}-a8908_units`]: "metric"
              }
            ]
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid number",
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-height_cm` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-weight_kg`,
      type: "number_field",
      eim: hasEim("weight_kg", fragment_params),
      label: "Weight: kilograms",
      min: 0,
      max: 500,
      required: required,
      display_if: {
        $or: [
          {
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
                    [`${prefix}-measurement_units`]: "metric"
                  }
                ]
              }
            ]
          },
          {
            $and: [
              {
                "context.application_form": "17-8908"
              },
              {
                [`${prefix}-a8908_units`]: "metric"
              }
            ]
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid number",
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-weight_kg` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      display_if: {
        "context.application_form": "17-8908"
      },
      errors: {
        field_required: "Required"
      },
      id: `${prefix}-a8908_weight_loss`,
      options: [
        {
          label: "Yes",
          value: "yes"
        },
        {
          label: "No",
          value: "no"
        }
      ],
      required: required,
      title: "b) ond insured: Height: Feet",
      type: "radio_group",
      eim: hasEim("a8908_weight_loss", fragment_params),
      should_compile: is_joint_insured,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_weight_loss` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_weight_loss`,
      type: "radio_group",
      eim: hasEim("a8908_weight_loss", fragment_params),
      title: "b) Within the past 12 months, have you had a weight loss of more than 10 pounds (4.5 kilograms)?",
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
      should_compile: !is_joint_insured,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_weight_loss` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_weight_loss_lb`,
      type: "number_field",
      eim: hasEim("a8908_weight_loss_lb", fragment_params),
      label: "If yes, amount: pounds",
      min: 0,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                [`${prefix}-a8908_weight_loss`]: "yes"
              },
              {
                [`${prefix}-a8908_units`]: "imperial"
              }
            ]
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid number"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_weight_loss_lb` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_weight_loss_kg`,
      type: "number_field",
      eim: hasEim("a8908_weight_loss_kg", fragment_params),
      label: "If yes, amount: kilograms",
      min: 0,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                [`${prefix}-a8908_weight_loss`]: "yes"
              },
              {
                [`${prefix}-a8908_units`]: "metric"
              }
            ]
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid number"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_weight_loss_kg` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_weight_loss_reason`,
      type: "free_text_field",
      eim: hasEim("a8908_weight_loss_reason", fragment_params),
      label: "Reason",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-a8908_weight_loss`]: "yes"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 75,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_weight_loss_reason` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_54_1`,
      type: "radio_group",
      eim: hasEim("a8908_14_54_1", fragment_params),
      title: "a) Are you currently pregnant?",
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
            [`${prefix}-sex`]: "female"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_54_1` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_54_1_details`,
      type: "date_field",
      eim: hasEim("a8908_14_54_1_details", fragment_params),
      label: "If yes, provide due date ",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                [`${prefix}-sex`]: "female"
              },
              {
                [`${prefix}-a8908_14_54_1`]: "yes"
              }
            ]
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid date",
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_54_1_details` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_54_b`,
      type: "radio_group",
      eim: hasEim("a8908_14_54_b", fragment_params),
      title: "b) Have you ever had infertility investigations or treatments, miscarriage or bleeding, preeclampsia or any other complication of pregnancy?",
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
            [`${prefix}-sex`]: "female"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_54_b` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_54_b_details`,
      type: "free_text_field",
      eim: hasEim("a8908_14_54_b_details", fragment_params),
      label: "If yes, provide full details",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                [`${prefix}-sex`]: "female"
              },
              {
                [`${prefix}-a8908_14_54_b`]: "yes"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 75,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_54_b_details` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_55`,
      type: "radio_group",
      eim: hasEim("a8908_14_55", fragment_params),
      title: "Is a full paramedical or medical examination being completed?",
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_55` }] : undefined,
      editable: is_client ? false : undefined
    },
    {
      id: `${prefix}-a8908_regular_provider`,
      type: "radio_group",
      eim: hasEim("a8908_regular_provider", fragment_params),
      title: "a) Do you have a regular healthcare provider or clinic?",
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_regular_provider` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_provider_name`,
      type: "free_text_field",
      eim: hasEim("a8908_provider_name", fragment_params),
      label: "Name of your regular healthcare provider or clinic",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-a8908_regular_provider`]: "yes"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 95,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_provider_name` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_provider_address`,
      type: "address_field",
      eim: hasEim("a8908_provider_address", fragment_params),
      title: "Address",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-a8908_regular_provider`]: "yes"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_provider_address` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_provider_address_line`,
      type: "iframe_loader",
      src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
      height: "0px",
      input_mapping: {
        address: `${prefix}-a8908_provider_address`
      },
      meta_data: {
        onRegistered: "inputData = inputData || {}; var a = inputData.address || {}; var num = [a.unit_number, a.building_number].filter(function (x) { return !!x; }).join('-'); var line = [num, a.street_name].filter(function (x) { return !!x; }).join(' '); return line || null;",
        onUpdated: "inputData = inputData || {}; var a = inputData.address || {}; var num = [a.unit_number, a.building_number].filter(function (x) { return !!x; }).join('-'); var line = [num, a.street_name].filter(function (x) { return !!x; }).join(' '); return line || null;"
      },
      display_if: {
        "context.application_form": "17-8908"
      }
    },
    {
      id: `${prefix}-a8908_last_provider_name`,
      type: "free_text_field",
      eim: hasEim("a8908_last_provider_name", fragment_params),
      label: "Name of the healthcare provider or clinic you last visited",
      required: required,
      errors: {
        field_required: "Required"
      },
      max_length: 95,
      display_if: {
        "context.application_form": "17-8908"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_last_provider_name` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_last_provider_address`,
      type: "address_field",
      eim: hasEim("a8908_last_provider_address", fragment_params),
      title: "Their address",
      required: required,
      errors: {
        field_required: "Required"
      },
      display_if: {
        "context.application_form": "17-8908"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_last_provider_address` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_last_provider_address_line`,
      type: "iframe_loader",
      src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
      height: "0px",
      input_mapping: {
        address: `${prefix}-a8908_last_provider_address`
      },
      meta_data: {
        onRegistered: "inputData = inputData || {}; var a = inputData.address || {}; var num = [a.unit_number, a.building_number].filter(function (x) { return !!x; }).join('-'); var line = [num, a.street_name].filter(function (x) { return !!x; }).join(' '); return line || null;",
        onUpdated: "inputData = inputData || {}; var a = inputData.address || {}; var num = [a.unit_number, a.building_number].filter(function (x) { return !!x; }).join('-'); var line = [num, a.street_name].filter(function (x) { return !!x; }).join(' '); return line || null;"
      },
      display_if: {
        "context.application_form": "17-8908"
      }
    },
    {
      id: `${prefix}-a8908_last_provider_phone`,
      type: "phone_field",
      eim: hasEim("a8908_last_provider_phone", fragment_params),
      label: "Phone number",
      required: required,
      errors: {
        invalid_phone: "Enter a valid phone number",
        field_required: "Required"
      },
      display_if: {
        "context.application_form": "17-8908"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_last_provider_phone` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_last_visit_date`,
      type: "free_text_field",
      eim: hasEim("a8908_last_visit_date", fragment_params),
      label: "b) Date of last visit to a healthcare provider or clinic (month/year)",
      mask: "##/####",
      required: required,
      errors: {
        invalid_value: "Enter a valid value",
        field_required: "Required"
      },
      display_if: {
        "context.application_form": "17-8908"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_last_visit_date` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_last_visit_reason`,
      type: "radio_group",
      eim: hasEim("a8908_last_visit_reason", fragment_params),
      title: "What was the reason for this visit? Check one:",
      options: [
        {
          value: "annual_physical",
          label: "Annual physical"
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_last_visit_reason` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_last_visit_reason_other`,
      type: "free_text_field",
      eim: hasEim("a8908_last_visit_reason_other", fragment_params),
      label: "Other reason (specify)",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-a8908_last_visit_reason`]: "other"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 80,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_last_visit_reason_other` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_last_visit_details`,
      type: "free_text_field",
      eim: hasEim("a8908_last_visit_details", fragment_params),
      label: "Provide details including diagnosis, treatment and results",
      required: required,
      errors: {
        field_required: "Required"
      },
      max_length: 95,
      display_if: {
        "context.application_form": "17-8908"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_last_visit_details` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_records_current`,
      type: "radio_group",
      eim: hasEim("a8908_records_current", fragment_params),
      title: "c) Are the records with your healthcare provider current and complete?",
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_records_current` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_records_details`,
      type: "free_text_field",
      eim: hasEim("a8908_records_details", fragment_params),
      label: "If no, provide details",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-a8908_records_current`]: "no"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 75,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_records_details` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-weight_loss`,
      type: "radio_group",
      eim: hasEim("weight_loss", fragment_params),
      title: "In the past 12 months, have you lost more than 10 pounds (4.5 kilograms)?",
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-weight_loss` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-weight_loss_details`,
      type: "free_text_field",
      eim: hasEim("weight_loss_details", fragment_params),
      label: "If yes, how much and why?",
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
                [`${prefix}-weight_loss`]: "yes"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 84,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-weight_loss_details` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_units`,
      type: "radio_group",
      eim: hasEim("a8908_units", fragment_params),
      title: "a) How would you like to give your height and weight?",
      options: [
        {
          value: "imperial",
          label: "Feet, inches and pounds"
        },
        {
          value: "metric",
          label: "Centimetres and kilograms"
        }
      ],
      required: required,
      errors: {
        field_required: "Required"
      },
      display_if: {
        "context.application_form": "17-8908"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_units` }] : undefined,
      editable: is_client ? true : undefined
    }
  ].filter(({ should_compile }) => should_compile || should_compile === undefined);

  removeShouldCompile(fields);
  return applyDisplayIf(fields, display_if);
};
