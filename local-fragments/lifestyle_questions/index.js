/**
 * Travel, tobacco, alcohol and drugs, aviation, hazardous activities, driving and criminal record.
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
      id: `${prefix}-travel_heading`,
      type: "form_paragraph",
      value: "Travel and residence",
      style: "background: #D5E8F9; padding: 8px; border-radius: 4px; border-left: 3px solid #2D8DE2; margin-bottom: 12px; display: inline-block; font-weight: bold; font-size: 14px;",
      display_if: {
        "context.application_form": "17-8921"
      }
    },
    {
      id: `${prefix}-travel_past_long`,
      type: "radio_group",
      eim: hasEim("travel_past_long", fragment_params),
      title: "Within the past 12 months, have you travelled or resided outside of Canada for more than six months?",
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-travel_past_long` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-travel_past_long_destination`,
      type: "free_text_field",
      eim: hasEim("travel_past_long_destination", fragment_params),
      label: "City and country",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            [`${prefix}-travel_past_long`]: "yes"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-travel_past_long_destination` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-travel_past_long_duration`,
      type: "free_text_field",
      eim: hasEim("travel_past_long_duration", fragment_params),
      label: "Total time you spent there",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            [`${prefix}-travel_past_long`]: "yes"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-travel_past_long_duration` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-travel_past_regions`,
      type: "radio_group",
      eim: hasEim("travel_past_regions", fragment_params),
      title: "Within the past 12 months, have you travelled or resided outside of Canada, the U.S., the Caribbean, United Kingdom or the European Union countries for any period? Note: Although Haiti is part of the Caribbean, if you spent any time in that country, you must declare it below.",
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-travel_past_regions` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-travel_past_regions_destination`,
      type: "free_text_field",
      eim: hasEim("travel_past_regions_destination", fragment_params),
      label: "City and country",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            [`${prefix}-travel_past_regions`]: "yes"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-travel_past_regions_destination` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-travel_past_regions_visits`,
      type: "free_text_field",
      eim: hasEim("travel_past_regions_visits", fragment_params),
      label: "How many times did you visit this destination?",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            [`${prefix}-travel_past_regions`]: "yes"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-travel_past_regions_visits` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-travel_past_regions_duration`,
      type: "free_text_field",
      eim: hasEim("travel_past_regions_duration", fragment_params),
      label: "Total time you spent there",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            [`${prefix}-travel_past_regions`]: "yes"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-travel_past_regions_duration` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-travel_next_long`,
      type: "radio_group",
      eim: hasEim("travel_next_long", fragment_params),
      title: "Within the next 12 months, do you plan to travel or reside outside of Canada for more than six months?",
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-travel_next_long` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-travel_next_long_destination`,
      type: "free_text_field",
      eim: hasEim("travel_next_long_destination", fragment_params),
      label: "City and country",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            [`${prefix}-travel_next_long`]: "yes"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-travel_next_long_destination` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-travel_next_long_duration`,
      type: "free_text_field",
      eim: hasEim("travel_next_long_duration", fragment_params),
      label: "Total time you plan to spend there",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            [`${prefix}-travel_next_long`]: "yes"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-travel_next_long_duration` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-travel_next_regions`,
      type: "radio_group",
      eim: hasEim("travel_next_regions", fragment_params),
      title: "Within the next 12 months, do you plan to travel or reside outside of Canada, the U.S., the Caribbean, United Kingdom or the European Union countries for any period? Note: Although Haiti is part of the Caribbean, if you plan to spend any time in that country, you must declare it below.",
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-travel_next_regions` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-travel_next_regions_destination`,
      type: "free_text_field",
      eim: hasEim("travel_next_regions_destination", fragment_params),
      label: "City and country",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            [`${prefix}-travel_next_regions`]: "yes"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-travel_next_regions_destination` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-travel_next_regions_visits`,
      type: "free_text_field",
      eim: hasEim("travel_next_regions_visits", fragment_params),
      label: "How many times do you plan to visit this destination?",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            [`${prefix}-travel_next_regions`]: "yes"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-travel_next_regions_visits` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-travel_next_regions_duration`,
      type: "free_text_field",
      eim: hasEim("travel_next_regions_duration", fragment_params),
      label: "Total time you plan to spend there",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            [`${prefix}-travel_next_regions`]: "yes"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-travel_next_regions_duration` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-foreign_travel_note`,
      type: "form_note",
      value: "Foreign travel form may be required: if you answered yes to any travel question above, Canada Life may ask for a customer interview, or for the Foreign travel/Residence questionnaire (form B0443A), completed outside this workflow.",
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            $or: [
              {
                [`${prefix}-travel_past_long`]: "yes"
              },
              {
                [`${prefix}-travel_past_regions`]: "yes"
              },
              {
                [`${prefix}-travel_next_long`]: "yes"
              },
              {
                [`${prefix}-travel_next_regions`]: "yes"
              }
            ]
          }
        ]
      }
    },
    {
      id: `${prefix}-tobacco_use`,
      type: "radio_group",
      eim: hasEim("tobacco_use", fragment_params),
      title: "In the past 5 years, have you used any tobacco, nicotine products including nicotine replacement therapy (gum, patches etc.), or vapour/vape products (for example e-juice, cannabis – THC and CBD)?",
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
        "context.application_form": "17-8921"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-tobacco_use` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-tobacco_products`,
      type: "checkbox_group",
      eim: hasEim("tobacco_products", fragment_params),
      title: "Product (check all that apply)",
      options: [
        {
          value: "cigarettes",
          label: "Cigarettes, e-cigarettes"
        },
        {
          value: "cigarillo",
          label: "Cigarillo"
        },
        {
          value: "pipe",
          label: "Pipe"
        },
        {
          value: "cigars",
          label: "Cigars"
        },
        {
          value: "nicotine_patch_gum",
          label: "Nicotine patch or gum"
        },
        {
          value: "vape",
          label: "Vapour, vape products (for example, e-juice, cannabis (THC and CBD))"
        },
        {
          value: "other",
          label: "Other, specify (for example, chewing tobacco, hookah, snuff, betel nuts, etc.):"
        }
      ],
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            [`${prefix}-tobacco_use`]: "yes"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-tobacco_products` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-tobacco_cigarettes_quantity`,
      type: "free_text_field",
      eim: hasEim("tobacco_cigarettes_quantity", fragment_params),
      label: "Cigarettes, e-cigarettes: how many used",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                [`${prefix}-tobacco_use`]: "yes"
              },
              {
                [`${prefix}-tobacco_products.cigarettes`]: "cigarettes"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 6,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-tobacco_cigarettes_quantity` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-tobacco_cigarettes_frequency`,
      type: "radio_group",
      eim: hasEim("tobacco_cigarettes_frequency", fragment_params),
      title: "Cigarettes, e-cigarettes: how often? Every:",
      options: [
        {
          value: "day",
          label: "Day"
        },
        {
          value: "week",
          label: "Week"
        },
        {
          value: "month",
          label: "Month"
        },
        {
          value: "year",
          label: "Year"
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
                [`${prefix}-tobacco_use`]: "yes"
              },
              {
                [`${prefix}-tobacco_products.cigarettes`]: "cigarettes"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-tobacco_cigarettes_frequency` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-tobacco_cigarettes_last_used`,
      type: "free_text_field",
      eim: hasEim("tobacco_cigarettes_last_used", fragment_params),
      label: "Cigarettes, e-cigarettes: date you last used (month/year)",
      mask: "##/####",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                [`${prefix}-tobacco_use`]: "yes"
              },
              {
                [`${prefix}-tobacco_products.cigarettes`]: "cigarettes"
              }
            ]
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid value",
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-tobacco_cigarettes_last_used` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-tobacco_cigarillo_quantity`,
      type: "free_text_field",
      eim: hasEim("tobacco_cigarillo_quantity", fragment_params),
      label: "Cigarillo: how many used",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                [`${prefix}-tobacco_use`]: "yes"
              },
              {
                [`${prefix}-tobacco_products.cigarillo`]: "cigarillo"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 6,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-tobacco_cigarillo_quantity` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-tobacco_cigarillo_frequency`,
      type: "radio_group",
      eim: hasEim("tobacco_cigarillo_frequency", fragment_params),
      title: "Cigarillo: how often? Every:",
      options: [
        {
          value: "day",
          label: "Day"
        },
        {
          value: "week",
          label: "Week"
        },
        {
          value: "month",
          label: "Month"
        },
        {
          value: "year",
          label: "Year"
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
                [`${prefix}-tobacco_use`]: "yes"
              },
              {
                [`${prefix}-tobacco_products.cigarillo`]: "cigarillo"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-tobacco_cigarillo_frequency` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-tobacco_cigarillo_last_used`,
      type: "free_text_field",
      eim: hasEim("tobacco_cigarillo_last_used", fragment_params),
      label: "Cigarillo: date you last used (month/year)",
      mask: "##/####",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                [`${prefix}-tobacco_use`]: "yes"
              },
              {
                [`${prefix}-tobacco_products.cigarillo`]: "cigarillo"
              }
            ]
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid value",
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-tobacco_cigarillo_last_used` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-tobacco_pipe_quantity`,
      type: "free_text_field",
      eim: hasEim("tobacco_pipe_quantity", fragment_params),
      label: "Pipe: how many used",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                [`${prefix}-tobacco_use`]: "yes"
              },
              {
                [`${prefix}-tobacco_products.pipe`]: "pipe"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 6,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-tobacco_pipe_quantity` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-tobacco_pipe_frequency`,
      type: "radio_group",
      eim: hasEim("tobacco_pipe_frequency", fragment_params),
      title: "Pipe: how often? Every:",
      options: [
        {
          value: "day",
          label: "Day"
        },
        {
          value: "week",
          label: "Week"
        },
        {
          value: "month",
          label: "Month"
        },
        {
          value: "year",
          label: "Year"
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
                [`${prefix}-tobacco_use`]: "yes"
              },
              {
                [`${prefix}-tobacco_products.pipe`]: "pipe"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-tobacco_pipe_frequency` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-tobacco_pipe_last_used`,
      type: "free_text_field",
      eim: hasEim("tobacco_pipe_last_used", fragment_params),
      label: "Pipe: date you last used (month/year)",
      mask: "##/####",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                [`${prefix}-tobacco_use`]: "yes"
              },
              {
                [`${prefix}-tobacco_products.pipe`]: "pipe"
              }
            ]
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid value",
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-tobacco_pipe_last_used` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-tobacco_cigars_quantity`,
      type: "free_text_field",
      eim: hasEim("tobacco_cigars_quantity", fragment_params),
      label: "Cigars: how many used",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                [`${prefix}-tobacco_use`]: "yes"
              },
              {
                [`${prefix}-tobacco_products.cigars`]: "cigars"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 6,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-tobacco_cigars_quantity` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-tobacco_cigars_frequency`,
      type: "radio_group",
      eim: hasEim("tobacco_cigars_frequency", fragment_params),
      title: "Cigars: how often? Every:",
      options: [
        {
          value: "day",
          label: "Day"
        },
        {
          value: "week",
          label: "Week"
        },
        {
          value: "month",
          label: "Month"
        },
        {
          value: "year",
          label: "Year"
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
                [`${prefix}-tobacco_use`]: "yes"
              },
              {
                [`${prefix}-tobacco_products.cigars`]: "cigars"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-tobacco_cigars_frequency` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-tobacco_cigars_last_used`,
      type: "free_text_field",
      eim: hasEim("tobacco_cigars_last_used", fragment_params),
      label: "Cigars: date you last used (month/year)",
      mask: "##/####",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                [`${prefix}-tobacco_use`]: "yes"
              },
              {
                [`${prefix}-tobacco_products.cigars`]: "cigars"
              }
            ]
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid value",
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-tobacco_cigars_last_used` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-tobacco_nicotine_patch_gum_quantity`,
      type: "free_text_field",
      eim: hasEim("tobacco_nicotine_patch_gum_quantity", fragment_params),
      label: "Nicotine patch or gum: how many used",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                [`${prefix}-tobacco_use`]: "yes"
              },
              {
                [`${prefix}-tobacco_products.nicotine_patch_gum`]: "nicotine_patch_gum"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 6,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-tobacco_nicotine_patch_gum_quantity` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-tobacco_nicotine_patch_gum_frequency`,
      type: "radio_group",
      eim: hasEim("tobacco_nicotine_patch_gum_frequency", fragment_params),
      title: "Nicotine patch or gum: how often? Every:",
      options: [
        {
          value: "day",
          label: "Day"
        },
        {
          value: "week",
          label: "Week"
        },
        {
          value: "month",
          label: "Month"
        },
        {
          value: "year",
          label: "Year"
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
                [`${prefix}-tobacco_use`]: "yes"
              },
              {
                [`${prefix}-tobacco_products.nicotine_patch_gum`]: "nicotine_patch_gum"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-tobacco_nicotine_patch_gum_frequency` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-tobacco_nicotine_patch_gum_last_used`,
      type: "free_text_field",
      eim: hasEim("tobacco_nicotine_patch_gum_last_used", fragment_params),
      label: "Nicotine patch or gum: date you last used (month/year)",
      mask: "##/####",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                [`${prefix}-tobacco_use`]: "yes"
              },
              {
                [`${prefix}-tobacco_products.nicotine_patch_gum`]: "nicotine_patch_gum"
              }
            ]
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid value",
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-tobacco_nicotine_patch_gum_last_used` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-tobacco_vape_quantity`,
      type: "free_text_field",
      eim: hasEim("tobacco_vape_quantity", fragment_params),
      label: "Vapour, vape products: how many used",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                [`${prefix}-tobacco_use`]: "yes"
              },
              {
                [`${prefix}-tobacco_products.vape`]: "vape"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 6,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-tobacco_vape_quantity` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-tobacco_vape_frequency`,
      type: "radio_group",
      eim: hasEim("tobacco_vape_frequency", fragment_params),
      title: "Vapour, vape products: how often? Every:",
      options: [
        {
          value: "day",
          label: "Day"
        },
        {
          value: "week",
          label: "Week"
        },
        {
          value: "month",
          label: "Month"
        },
        {
          value: "year",
          label: "Year"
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
                [`${prefix}-tobacco_use`]: "yes"
              },
              {
                [`${prefix}-tobacco_products.vape`]: "vape"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-tobacco_vape_frequency` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-tobacco_vape_last_used`,
      type: "free_text_field",
      eim: hasEim("tobacco_vape_last_used", fragment_params),
      label: "Vapour, vape products: date you last used (month/year)",
      mask: "##/####",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                [`${prefix}-tobacco_use`]: "yes"
              },
              {
                [`${prefix}-tobacco_products.vape`]: "vape"
              }
            ]
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid value",
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-tobacco_vape_last_used` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-tobacco_other_quantity`,
      type: "free_text_field",
      eim: hasEim("tobacco_other_quantity", fragment_params),
      label: "Other: how many used",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                [`${prefix}-tobacco_use`]: "yes"
              },
              {
                [`${prefix}-tobacco_products.other`]: "other"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 6,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-tobacco_other_quantity` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-tobacco_other_frequency`,
      type: "radio_group",
      eim: hasEim("tobacco_other_frequency", fragment_params),
      title: "Other: how often? Every:",
      options: [
        {
          value: "day",
          label: "Day"
        },
        {
          value: "week",
          label: "Week"
        },
        {
          value: "month",
          label: "Month"
        },
        {
          value: "year",
          label: "Year"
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
                [`${prefix}-tobacco_use`]: "yes"
              },
              {
                [`${prefix}-tobacco_products.other`]: "other"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-tobacco_other_frequency` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-tobacco_other_last_used`,
      type: "free_text_field",
      eim: hasEim("tobacco_other_last_used", fragment_params),
      label: "Other: date you last used (month/year)",
      mask: "##/####",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                [`${prefix}-tobacco_use`]: "yes"
              },
              {
                [`${prefix}-tobacco_products.other`]: "other"
              }
            ]
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid value",
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-tobacco_other_last_used` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-tobacco_other_specify`,
      type: "free_text_field",
      eim: hasEim("tobacco_other_specify", fragment_params),
      label: "Other product, specify",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                [`${prefix}-tobacco_use`]: "yes"
              },
              {
                [`${prefix}-tobacco_products.other`]: "other"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 32,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-tobacco_other_specify` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-alcohol`,
      type: "radio_group",
      eim: hasEim("alcohol", fragment_params),
      title: "Do you drink alcoholic beverages?",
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-alcohol` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-alcohol_drinks_per_week`,
      type: "number_field",
      eim: hasEim("alcohol_drinks_per_week", fragment_params),
      label: "If yes, how many drinks in total do you have weekly? (wine, beer, spirits)",
      min: 0,
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            [`${prefix}-alcohol`]: "yes"
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid number",
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-alcohol_drinks_per_week` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-drink_note`,
      type: "form_note",
      value: "One drink equals: 341 ml (12 oz) beer, cider, cooler or ready-to-drink; 142 ml (5 oz) glass of wine; or 43 ml (1.5 oz) shot of spirits (vodka, rum, whisky, gin, etc.)",
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            [`${prefix}-alcohol`]: "yes"
          }
        ]
      }
    },
    {
      id: `${prefix}-cannabis`,
      type: "radio_group",
      eim: hasEim("cannabis", fragment_params),
      title: "In the past 5 years, have you used cannabis or hashish?",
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-cannabis` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-cannabis_quantity`,
      type: "free_text_field",
      eim: hasEim("cannabis_quantity", fragment_params),
      label: "If yes, provide details: How many used",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            [`${prefix}-cannabis`]: "yes"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 6,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-cannabis_quantity` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-cannabis_frequency`,
      type: "radio_group",
      eim: hasEim("cannabis_frequency", fragment_params),
      title: "How often? Every:",
      options: [
        {
          value: "day",
          label: "Day"
        },
        {
          value: "week",
          label: "Week"
        },
        {
          value: "month",
          label: "Month"
        },
        {
          value: "year",
          label: "Year"
        }
      ],
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            [`${prefix}-cannabis`]: "yes"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-cannabis_frequency` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-cannabis_last_used`,
      type: "free_text_field",
      eim: hasEim("cannabis_last_used", fragment_params),
      label: "Date you last used (month/year)",
      mask: "##/####",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            [`${prefix}-cannabis`]: "yes"
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid value",
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-cannabis_last_used` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-substance_treatment`,
      type: "radio_group",
      eim: hasEim("substance_treatment", fragment_params),
      title: "Have you ever been treated, counselled or gone to meetings for alcohol or drug abuse?",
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-substance_treatment` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-substance_advice`,
      type: "radio_group",
      eim: hasEim("substance_advice", fragment_params),
      title: "Has a healthcare or other professional ever recommended that you get treatment or counselling or limit the amount of alcohol or drugs you use?",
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-substance_advice` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-non_prescribed_drugs`,
      type: "radio_group",
      eim: hasEim("non_prescribed_drugs", fragment_params),
      title: "In the past 10 years, have you ever used any drugs or narcotics that weren’t prescribed to you (for example, cocaine, LSD, anabolic steroids or amphetamines)?",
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-non_prescribed_drugs` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-drug_alcohol_forms_note`,
      type: "form_note",
      value: "Drug or alcohol use forms may be required: if you answered yes to any treatment, counselling or drug use question above, Canada Life may ask for a customer interview, or for the Alcohol questionnaire (form B0430B) and/or the Drug questionnaire (form B0426A), completed outside this workflow.",
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            $or: [
              {
                [`${prefix}-substance_treatment`]: "yes"
              },
              {
                [`${prefix}-substance_advice`]: "yes"
              },
              {
                [`${prefix}-non_prescribed_drugs`]: "yes"
              }
            ]
          }
        ]
      }
    },
    {
      id: `${prefix}-impaired_driving`,
      type: "radio_group",
      eim: hasEim("impaired_driving", fragment_params),
      title: "In the past 10 years, have you been charged or convicted of impaired driving or for refusing to give a breath sample?",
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-impaired_driving` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-impaired_driving_details`,
      type: "free_text_field",
      eim: hasEim("impaired_driving_details", fragment_params),
      label: "If yes, details and dates (day/month/year)",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            [`${prefix}-impaired_driving`]: "yes"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 75,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-impaired_driving_details` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-traffic_violations`,
      type: "radio_group",
      eim: hasEim("traffic_violations", fragment_params),
      title: "Other than noted above, in the past 3 years have you been charged or convicted for traffic violations (for example, speeding tickets), or has your driver’s licence been suspended or taken away?",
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-traffic_violations` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-traffic_violations_details`,
      type: "free_text_field",
      eim: hasEim("traffic_violations_details", fragment_params),
      label: "If yes, details and dates (day/month/year)",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            [`${prefix}-traffic_violations`]: "yes"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 75,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-traffic_violations_details` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-licence_heading`,
      type: "form_paragraph",
      value: "Driver’s licence information. Complete if you answered yes to either driving question above, or if a Motor Vehicle Report Authorization is required.",
      display_if: {
        "context.application_form": "17-8921"
      }
    },
    {
      id: `${prefix}-licence_number`,
      type: "free_text_field",
      eim: hasEim("licence_number", fragment_params),
      label: "Your driver’s licence number",
      errors: {
        field_required: "Required when you answer yes to either driving question"
      },
      max_length: 32,
      display_if: {
        $or: [
          {
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                "context.application_form": "17-8908"
              },
              {
                $or: [
                  {
                    [`${prefix}-a8908_14_51_a`]: "yes"
                  },
                  {
                    [`${prefix}-a8908_14_51_b`]: "yes"
                  }
                ]
              }
            ]
          }
        ]
      },
      required: false,
      required_if: {
        $or: [
          {
            $and: [
              {
                "context.application_form": "17-8921"
              },
              {
                $or: [
                  {
                    [`${prefix}-impaired_driving`]: "yes"
                  },
                  {
                    [`${prefix}-traffic_violations`]: "yes"
                  }
                ]
              }
            ]
          },
          {
            "context.application_form": "17-8908"
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-licence_number` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-licence_jurisdiction`,
      type: "free_text_field",
      eim: hasEim("licence_jurisdiction", fragment_params),
      label: "Issuing jurisdiction",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $or: [
              {
                [`${prefix}-a8908_14_51_a`]: "yes"
              },
              {
                [`${prefix}-a8908_14_51_b`]: "yes"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 32,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-licence_jurisdiction` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-licence_province`,
      type: "dropdown",
      eim: hasEim("licence_province", fragment_params),
      label: "Province that issued your licence",
      options: [
        {
          value: "Alberta",
          label: "Alberta"
        },
        {
          value: "British Columbia",
          label: "British Columbia"
        },
        {
          value: "Manitoba",
          label: "Manitoba"
        },
        {
          value: "New Brunswick",
          label: "New Brunswick"
        },
        {
          value: "Newfoundland and Labrador",
          label: "Newfoundland and Labrador"
        },
        {
          value: "Northwest Territories",
          label: "Northwest Territories"
        },
        {
          value: "Nova Scotia",
          label: "Nova Scotia"
        },
        {
          value: "Nunavut",
          label: "Nunavut"
        },
        {
          value: "Ontario",
          label: "Ontario"
        },
        {
          value: "Prince Edward Island",
          label: "Prince Edward Island"
        },
        {
          value: "Quebec",
          label: "Quebec"
        },
        {
          value: "Saskatchewan",
          label: "Saskatchewan"
        },
        {
          value: "Yukon",
          label: "Yukon"
        }
      ],
      required_if: {
        $or: [
          {
            [`${prefix}-impaired_driving`]: "yes"
          },
          {
            [`${prefix}-traffic_violations`]: "yes"
          }
        ]
      },
      errors: {
        field_required: "Required when you answer yes to either driving question"
      },
      display_if: {
        "context.application_form": "17-8921"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-licence_province` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-licence_issue_date`,
      type: "date_field",
      eim: hasEim("licence_issue_date", fragment_params),
      label: "Date your licence was issued",
      errors: {
        invalid_value: "Enter a valid date",
        field_required: "Required when you answer yes to either driving question"
      },
      display_if: {
        $or: [
          {
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                "context.application_form": "17-8908"
              },
              {
                $or: [
                  {
                    [`${prefix}-a8908_14_51_a`]: "yes"
                  },
                  {
                    [`${prefix}-a8908_14_51_b`]: "yes"
                  }
                ]
              }
            ]
          }
        ]
      },
      required: false,
      required_if: {
        $or: [
          {
            $and: [
              {
                "context.application_form": "17-8921"
              },
              {
                $or: [
                  {
                    [`${prefix}-impaired_driving`]: "yes"
                  },
                  {
                    [`${prefix}-traffic_violations`]: "yes"
                  }
                ]
              }
            ]
          },
          {
            "context.application_form": "17-8908"
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-licence_issue_date` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-licence_expiry_date`,
      type: "date_field",
      eim: hasEim("licence_expiry_date", fragment_params),
      label: "Expiry date",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $or: [
              {
                [`${prefix}-a8908_14_51_a`]: "yes"
              },
              {
                [`${prefix}-a8908_14_51_b`]: "yes"
              }
            ]
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid date",
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-licence_expiry_date` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_52_a`,
      type: "radio_group",
      eim: hasEim("a8908_14_52_a", fragment_params),
      title: "a) Within the past 10 years, have you been convicted of, or charged with, any criminal offences in Canada or elsewhere?",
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_52_a` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_52_b`,
      type: "radio_group",
      eim: hasEim("a8908_14_52_b", fragment_params),
      title: "b) Do you have any criminal charges pending?",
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_52_b` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      display_if: {
        "context.application_form": "17-8908"
      },
      errors: {
        field_required: "Required"
      },
      id: `${prefix}-a8908_14_52_b_do_you_have`,
      label: "b) Do you have any criminal charges pending?",
      max_length: 84,
      required: required,
      type: "free_text_field",
      eim: hasEim("a8908_14_52_b_do_you_have", fragment_params),
      should_compile: is_joint_insured,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_52_b_do_you_have` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_52_b_details`,
      type: "free_text_field",
      eim: hasEim("a8908_14_52_b_details", fragment_params),
      label: "If yes to either question above: provide details, dates and nature of offence(s), probation end-date(s) and jail sentence (include exact dates): First insured",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $or: [
              {
                [`${prefix}-a8908_14_52_a`]: "yes"
              },
              {
                [`${prefix}-a8908_14_52_b`]: "yes"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      title: "If yes to either question above: provide details, dates and nature of offence(s), probation end-date(s) and jail sentence (include exact dates)",
      max_length: 84,
      should_compile: !is_joint_insured,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_52_b_details` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-mvr_note`,
      type: "form_note",
      value: "Driving record form required: complete the Motor Vehicle Report Authorization outside this workflow if you answered yes to either driving question above and hold a licence issued by British Columbia, Manitoba, Quebec, Northwest Territories or Yukon, or if the life insurance applied for is $10 million and more ($2 million and more if you’re age 70 or older).",
      display_if: {
        "context.application_form": "17-8921"
      }
    },
    {
      id: `${prefix}-criminal_record`,
      type: "radio_group",
      eim: hasEim("criminal_record", fragment_params),
      title: "Within the past 10 years have you been charged with or convicted of a criminal offence in or outside of Canada, or are there charges pending?",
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-criminal_record` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-offence_date`,
      type: "free_text_field",
      eim: hasEim("offence_date", fragment_params),
      label: "Date the offence happened (month/year)",
      mask: "##/####",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            [`${prefix}-criminal_record`]: "yes"
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid value",
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-offence_date` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-offence_description`,
      type: "free_text_field",
      eim: hasEim("offence_description", fragment_params),
      label: "Description",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            [`${prefix}-criminal_record`]: "yes"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-offence_description` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-sentence`,
      type: "radio_group",
      eim: hasEim("sentence", fragment_params),
      title: "What was the sentence?",
      options: [
        {
          value: "probation",
          label: "Probation"
        },
        {
          value: "jail",
          label: "Jail sentence"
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
            "context.application_form": "17-8921"
          },
          {
            [`${prefix}-criminal_record`]: "yes"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-sentence` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-sentence_other`,
      type: "free_text_field",
      eim: hasEim("sentence_other", fragment_params),
      label: "Other sentence (specify)",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                [`${prefix}-criminal_record`]: "yes"
              },
              {
                [`${prefix}-sentence`]: "other"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 23,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-sentence_other` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-sentence_start`,
      type: "free_text_field",
      eim: hasEim("sentence_start", fragment_params),
      label: "Dates you served your sentence: Start (month/year)",
      mask: "##/####",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            [`${prefix}-criminal_record`]: "yes"
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid value",
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-sentence_start` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-sentence_end`,
      type: "free_text_field",
      eim: hasEim("sentence_end", fragment_params),
      label: "End (month/year)",
      mask: "##/####",
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            [`${prefix}-criminal_record`]: "yes"
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid value"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-sentence_end` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-aviation`,
      type: "radio_group",
      eim: hasEim("aviation", fragment_params),
      title: "In the past 5 years have you flown as a pilot, student pilot or crew member of any type of aircraft, or do you plan to in the future?",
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-aviation` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-aviation_note`,
      type: "form_note",
      value: "If yes, the advisor can also have the Aviation questionnaire (form 17-8321) completed and attached outside this workflow.",
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            [`${prefix}-aviation`]: "yes"
          }
        ]
      }
    },
    {
      id: `${prefix}-hazardous_activities`,
      type: "radio_group",
      eim: hasEim("hazardous_activities", fragment_params),
      title: "In the past 2 years have you engaged in any hazardous activity, or do you plan to in the future? Examples include, but are not limited to, racing, scuba-diving, hang-gliding, parachuting, bungee-jumping, ballooning, mountain climbing, helicopter/CAT skiing, or back-country/out-of-bounds skiing/snowmobiling.",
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-hazardous_activities` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-hazardous_activities_details`,
      type: "free_text_field",
      eim: hasEim("hazardous_activities_details", fragment_params),
      label: "If yes, state which hazardous activities",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            [`${prefix}-hazardous_activities`]: "yes"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 75,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-hazardous_activities_details` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_6_a`,
      type: "radio_group",
      eim: hasEim("a8908_14_6_a", fragment_params),
      title: "a) Within the past 12 months, have you travelled, lived or worked outside of Canada and the United States?",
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_6_a` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_6_a_details`,
      type: "free_text_field",
      eim: hasEim("a8908_14_6_a_details", fragment_params),
      label: "If yes, provide details including city or region, country, reason, frequency and duration",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-a8908_14_6_a`]: "yes"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_6_a_details` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_6_b`,
      type: "radio_group",
      eim: hasEim("a8908_14_6_b", fragment_params),
      title: "b) Within the next 12 months, do you intend to travel, live or work outside of Canada and the United States?",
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_6_b` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_6_b_details`,
      type: "free_text_field",
      eim: hasEim("a8908_14_6_b_details", fragment_params),
      label: "If yes, provide details including city or region, country, reason, frequency and duration",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-a8908_14_6_b`]: "yes"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_6_b_details` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_tobacco`,
      type: "radio_group",
      eim: hasEim("a8908_tobacco", fragment_params),
      title: "Within the past 5 years, have you used any tobacco, nicotine products including nicotine replacement therapy (gum, patches etc.), cannabis (marijuana), hashish or vapour/vape products (for example e-juice, cannabis – THC and CBD)?",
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
        "context.application_form": "17-8908"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_tobacco` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_tobacco_products`,
      type: "checkbox_group",
      eim: hasEim("a8908_tobacco_products", fragment_params),
      title: "Product (check all that apply)",
      options: [
        {
          value: "cigarettes_e_cigarettes",
          label: "Cigarettes, e-cigarettes"
        },
        {
          value: "cigarillos",
          label: "Cigarillos"
        },
        {
          value: "pipe",
          label: "Pipe"
        },
        {
          value: "cigars",
          label: "Cigars"
        },
        {
          value: "marijiuana_cannabis_hashish",
          label: "Marijiuana, cannabis, hashish"
        },
        {
          value: "nicotine_patch_or",
          label: "Nicotine patch or gum"
        },
        {
          value: "vapour_vape_products",
          label: "Vapour, vape products"
        },
        {
          value: "other_specify",
          label: "Other, specify"
        }
      ],
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-a8908_tobacco`]: "yes"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_tobacco_products` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_tobacco_cigarettes_e_cigarettes_number`,
      type: "free_text_field",
      eim: hasEim("a8908_tobacco_cigarettes_e_cigarettes_number", fragment_params),
      label: "Cigarettes, e-cigarettes: number used",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                [`${prefix}-a8908_tobacco`]: "yes"
              },
              {
                [`${prefix}-a8908_tobacco_products.cigarettes_e_cigarettes`]: "cigarettes_e_cigarettes"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 6,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_tobacco_cigarettes_e_cigarettes_number` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_tobacco_cigarettes_e_cigarettes_frequency`,
      type: "radio_group",
      eim: hasEim("a8908_tobacco_cigarettes_e_cigarettes_frequency", fragment_params),
      title: "Cigarettes, e-cigarettes: frequency of use",
      options: [
        {
          value: "day",
          label: "Day"
        },
        {
          value: "week",
          label: "Week"
        },
        {
          value: "month",
          label: "Month"
        },
        {
          value: "year",
          label: "Year"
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
                [`${prefix}-a8908_tobacco`]: "yes"
              },
              {
                [`${prefix}-a8908_tobacco_products.cigarettes_e_cigarettes`]: "cigarettes_e_cigarettes"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_tobacco_cigarettes_e_cigarettes_frequency` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_tobacco_cigarettes_e_cigarettes_last_used`,
      type: "date_field",
      eim: hasEim("a8908_tobacco_cigarettes_e_cigarettes_last_used", fragment_params),
      label: "Cigarettes, e-cigarettes: date last used",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                [`${prefix}-a8908_tobacco`]: "yes"
              },
              {
                [`${prefix}-a8908_tobacco_products.cigarettes_e_cigarettes`]: "cigarettes_e_cigarettes"
              }
            ]
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid date",
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_tobacco_cigarettes_e_cigarettes_last_used` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_tobacco_cigarillos_number`,
      type: "free_text_field",
      eim: hasEim("a8908_tobacco_cigarillos_number", fragment_params),
      label: "Cigarillos: number used",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                [`${prefix}-a8908_tobacco`]: "yes"
              },
              {
                [`${prefix}-a8908_tobacco_products.cigarillos`]: "cigarillos"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 6,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_tobacco_cigarillos_number` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_tobacco_cigarillos_frequency`,
      type: "radio_group",
      eim: hasEim("a8908_tobacco_cigarillos_frequency", fragment_params),
      title: "Cigarillos: frequency of use",
      options: [
        {
          value: "day",
          label: "Day"
        },
        {
          value: "week",
          label: "Week"
        },
        {
          value: "month",
          label: "Month"
        },
        {
          value: "year",
          label: "Year"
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
                [`${prefix}-a8908_tobacco`]: "yes"
              },
              {
                [`${prefix}-a8908_tobacco_products.cigarillos`]: "cigarillos"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_tobacco_cigarillos_frequency` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_tobacco_cigarillos_last_used`,
      type: "date_field",
      eim: hasEim("a8908_tobacco_cigarillos_last_used", fragment_params),
      label: "Cigarillos: date last used",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                [`${prefix}-a8908_tobacco`]: "yes"
              },
              {
                [`${prefix}-a8908_tobacco_products.cigarillos`]: "cigarillos"
              }
            ]
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid date",
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_tobacco_cigarillos_last_used` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_tobacco_pipe_number`,
      type: "free_text_field",
      eim: hasEim("a8908_tobacco_pipe_number", fragment_params),
      label: "Pipe: number used",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                [`${prefix}-a8908_tobacco`]: "yes"
              },
              {
                [`${prefix}-a8908_tobacco_products.pipe`]: "pipe"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 6,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_tobacco_pipe_number` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_tobacco_pipe_frequency`,
      type: "radio_group",
      eim: hasEim("a8908_tobacco_pipe_frequency", fragment_params),
      title: "Pipe: frequency of use",
      options: [
        {
          value: "day",
          label: "Day"
        },
        {
          value: "week",
          label: "Week"
        },
        {
          value: "month",
          label: "Month"
        },
        {
          value: "year",
          label: "Year"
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
                [`${prefix}-a8908_tobacco`]: "yes"
              },
              {
                [`${prefix}-a8908_tobacco_products.pipe`]: "pipe"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_tobacco_pipe_frequency` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_tobacco_pipe_last_used`,
      type: "date_field",
      eim: hasEim("a8908_tobacco_pipe_last_used", fragment_params),
      label: "Pipe: date last used",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                [`${prefix}-a8908_tobacco`]: "yes"
              },
              {
                [`${prefix}-a8908_tobacco_products.pipe`]: "pipe"
              }
            ]
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid date",
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_tobacco_pipe_last_used` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_tobacco_cigars_number`,
      type: "free_text_field",
      eim: hasEim("a8908_tobacco_cigars_number", fragment_params),
      label: "Cigars: number used",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                [`${prefix}-a8908_tobacco`]: "yes"
              },
              {
                [`${prefix}-a8908_tobacco_products.cigars`]: "cigars"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 6,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_tobacco_cigars_number` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_tobacco_cigars_frequency`,
      type: "radio_group",
      eim: hasEim("a8908_tobacco_cigars_frequency", fragment_params),
      title: "Cigars: frequency of use",
      options: [
        {
          value: "day",
          label: "Day"
        },
        {
          value: "week",
          label: "Week"
        },
        {
          value: "month",
          label: "Month"
        },
        {
          value: "year",
          label: "Year"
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
                [`${prefix}-a8908_tobacco`]: "yes"
              },
              {
                [`${prefix}-a8908_tobacco_products.cigars`]: "cigars"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_tobacco_cigars_frequency` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_tobacco_cigars_last_used`,
      type: "date_field",
      eim: hasEim("a8908_tobacco_cigars_last_used", fragment_params),
      label: "Cigars: date last used",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                [`${prefix}-a8908_tobacco`]: "yes"
              },
              {
                [`${prefix}-a8908_tobacco_products.cigars`]: "cigars"
              }
            ]
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid date",
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_tobacco_cigars_last_used` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_tobacco_marijiuana_cannabis_hashish_number`,
      type: "free_text_field",
      eim: hasEim("a8908_tobacco_marijiuana_cannabis_hashish_number", fragment_params),
      label: "Marijiuana, cannabis, hashish: number used",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                [`${prefix}-a8908_tobacco`]: "yes"
              },
              {
                [`${prefix}-a8908_tobacco_products.marijiuana_cannabis_hashish`]: "marijiuana_cannabis_hashish"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 6,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_tobacco_marijiuana_cannabis_hashish_number` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_tobacco_marijiuana_cannabis_hashish_frequency`,
      type: "radio_group",
      eim: hasEim("a8908_tobacco_marijiuana_cannabis_hashish_frequency", fragment_params),
      title: "Marijiuana, cannabis, hashish: frequency of use",
      options: [
        {
          value: "day",
          label: "Day"
        },
        {
          value: "week",
          label: "Week"
        },
        {
          value: "month",
          label: "Month"
        },
        {
          value: "year",
          label: "Year"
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
                [`${prefix}-a8908_tobacco`]: "yes"
              },
              {
                [`${prefix}-a8908_tobacco_products.marijiuana_cannabis_hashish`]: "marijiuana_cannabis_hashish"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_tobacco_marijiuana_cannabis_hashish_frequency` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_tobacco_marijiuana_cannabis_hashish_last_used`,
      type: "date_field",
      eim: hasEim("a8908_tobacco_marijiuana_cannabis_hashish_last_used", fragment_params),
      label: "Marijiuana, cannabis, hashish: date last used",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                [`${prefix}-a8908_tobacco`]: "yes"
              },
              {
                [`${prefix}-a8908_tobacco_products.marijiuana_cannabis_hashish`]: "marijiuana_cannabis_hashish"
              }
            ]
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid date",
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_tobacco_marijiuana_cannabis_hashish_last_used` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_tobacco_nicotine_patch_or_number`,
      type: "free_text_field",
      eim: hasEim("a8908_tobacco_nicotine_patch_or_number", fragment_params),
      label: "Nicotine patch or gum: number used",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                [`${prefix}-a8908_tobacco`]: "yes"
              },
              {
                [`${prefix}-a8908_tobacco_products.nicotine_patch_or`]: "nicotine_patch_or"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 6,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_tobacco_nicotine_patch_or_number` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_tobacco_nicotine_patch_or_frequency`,
      type: "radio_group",
      eim: hasEim("a8908_tobacco_nicotine_patch_or_frequency", fragment_params),
      title: "Nicotine patch or gum: frequency of use",
      options: [
        {
          value: "day",
          label: "Day"
        },
        {
          value: "week",
          label: "Week"
        },
        {
          value: "month",
          label: "Month"
        },
        {
          value: "year",
          label: "Year"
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
                [`${prefix}-a8908_tobacco`]: "yes"
              },
              {
                [`${prefix}-a8908_tobacco_products.nicotine_patch_or`]: "nicotine_patch_or"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_tobacco_nicotine_patch_or_frequency` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_tobacco_nicotine_patch_or_last_used`,
      type: "date_field",
      eim: hasEim("a8908_tobacco_nicotine_patch_or_last_used", fragment_params),
      label: "Nicotine patch or gum: date last used",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                [`${prefix}-a8908_tobacco`]: "yes"
              },
              {
                [`${prefix}-a8908_tobacco_products.nicotine_patch_or`]: "nicotine_patch_or"
              }
            ]
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid date",
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_tobacco_nicotine_patch_or_last_used` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_tobacco_vapour_vape_products_number`,
      type: "free_text_field",
      eim: hasEim("a8908_tobacco_vapour_vape_products_number", fragment_params),
      label: "Vapour, vape products: number used",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                [`${prefix}-a8908_tobacco`]: "yes"
              },
              {
                [`${prefix}-a8908_tobacco_products.vapour_vape_products`]: "vapour_vape_products"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 6,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_tobacco_vapour_vape_products_number` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_tobacco_vapour_vape_products_frequency`,
      type: "radio_group",
      eim: hasEim("a8908_tobacco_vapour_vape_products_frequency", fragment_params),
      title: "Vapour, vape products: frequency of use",
      options: [
        {
          value: "day",
          label: "Day"
        },
        {
          value: "week",
          label: "Week"
        },
        {
          value: "month",
          label: "Month"
        },
        {
          value: "year",
          label: "Year"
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
                [`${prefix}-a8908_tobacco`]: "yes"
              },
              {
                [`${prefix}-a8908_tobacco_products.vapour_vape_products`]: "vapour_vape_products"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_tobacco_vapour_vape_products_frequency` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_tobacco_vapour_vape_products_last_used`,
      type: "date_field",
      eim: hasEim("a8908_tobacco_vapour_vape_products_last_used", fragment_params),
      label: "Vapour, vape products: date last used",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                [`${prefix}-a8908_tobacco`]: "yes"
              },
              {
                [`${prefix}-a8908_tobacco_products.vapour_vape_products`]: "vapour_vape_products"
              }
            ]
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid date",
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_tobacco_vapour_vape_products_last_used` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_tobacco_other_specify_number`,
      type: "free_text_field",
      eim: hasEim("a8908_tobacco_other_specify_number", fragment_params),
      label: "Other, specify: number used",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                [`${prefix}-a8908_tobacco`]: "yes"
              },
              {
                [`${prefix}-a8908_tobacco_products.other_specify`]: "other_specify"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 6,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_tobacco_other_specify_number` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_tobacco_other_specify_frequency`,
      type: "radio_group",
      eim: hasEim("a8908_tobacco_other_specify_frequency", fragment_params),
      title: "Other, specify: frequency of use",
      options: [
        {
          value: "day",
          label: "Day"
        },
        {
          value: "week",
          label: "Week"
        },
        {
          value: "month",
          label: "Month"
        },
        {
          value: "year",
          label: "Year"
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
                [`${prefix}-a8908_tobacco`]: "yes"
              },
              {
                [`${prefix}-a8908_tobacco_products.other_specify`]: "other_specify"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_tobacco_other_specify_frequency` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_tobacco_other_specify_last_used`,
      type: "date_field",
      eim: hasEim("a8908_tobacco_other_specify_last_used", fragment_params),
      label: "Other, specify: date last used",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                [`${prefix}-a8908_tobacco`]: "yes"
              },
              {
                [`${prefix}-a8908_tobacco_products.other_specify`]: "other_specify"
              }
            ]
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid date",
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_tobacco_other_specify_last_used` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_tobacco_other_specify_specify`,
      type: "free_text_field",
      eim: hasEim("a8908_tobacco_other_specify_specify", fragment_params),
      label: "Other, specify: specify",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                [`${prefix}-a8908_tobacco`]: "yes"
              },
              {
                [`${prefix}-a8908_tobacco_products.other_specify`]: "other_specify"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 35,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_tobacco_other_specify_specify` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_alcohol`,
      type: "radio_group",
      eim: hasEim("a8908_alcohol", fragment_params),
      title: "a) Do you drink alcoholic beverages?",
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_alcohol` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_alcohol_wine`,
      type: "number_field",
      eim: hasEim("a8908_alcohol_wine", fragment_params),
      label: "Wine: drinks per week (one drink equals a 142 ml (5 oz) glass of wine)",
      min: 0,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-a8908_alcohol`]: "yes"
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid number"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_alcohol_wine` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_alcohol_beer`,
      type: "number_field",
      eim: hasEim("a8908_alcohol_beer", fragment_params),
      label: "Beer: drinks per week (one drink equals 341 ml (12 oz) of beer, cider, cooler or ready-to-drink)",
      min: 0,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-a8908_alcohol`]: "yes"
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid number"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_alcohol_beer` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_alcohol_spirits`,
      type: "number_field",
      eim: hasEim("a8908_alcohol_spirits", fragment_params),
      label: "Spirits: drinks per week (one drink equals a 43 ml (1.5 oz) shot)",
      min: 0,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-a8908_alcohol`]: "yes"
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid number"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_alcohol_spirits` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_48_b`,
      type: "radio_group",
      eim: hasEim("a8908_14_48_b", fragment_params),
      title: "b) Have you ever used any non-prescribed drugs or narcotics (e.g., cocaine, LSD, barbiturates, amphetamines, etc.)?",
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_48_b` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_48_c`,
      type: "radio_group",
      eim: hasEim("a8908_14_48_c", fragment_params),
      title: "c) Have you ever been treated, counselled or attended meetings for alcohol or drug abuse, or has it been recommended that you seek treatmentwor counselling or reduce your alcohol or drug consumption?",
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_48_c` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_49`,
      type: "radio_group",
      eim: hasEim("a8908_14_49", fragment_params),
      title: "Within the past 5 years, have you flown, or do you expect to fly at any time in the future as a pilot, student pilot or crew member on any type of aircraft?",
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_49` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_50`,
      type: "radio_group",
      eim: hasEim("a8908_14_50", fragment_params),
      title: "Within the past 2 years, have you participated in, or do you plan to participate in, any hazardous sport, activity or hobby (e.g., racing, scuba-diving, hang-gliding, parachuting, bungee-jumping, ballooning, climbing, helicopter/CAT skiing, back- country/out-of-bounds skiing, martial arts, etc.)?",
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_50` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_51_a`,
      type: "radio_group",
      eim: hasEim("a8908_14_51_a", fragment_params),
      title: "a) Within the past 3 years, have you been convicted of, or are you currently charged with, any moving traffic violation(s), or has your driver’s licence been under suspension or revoked?",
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_51_a` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_51_a_details`,
      type: "free_text_field",
      eim: hasEim("a8908_14_51_a_details", fragment_params),
      label: "If yes, provide dates and details",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-a8908_14_51_a`]: "yes"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 75,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_51_a_details` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_51_b`,
      type: "radio_group",
      eim: hasEim("a8908_14_51_b", fragment_params),
      title: "b) Within the past 10 years, have you been convicted of either impaired driving or refusal to provide a breath sample?",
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_51_b` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_51_b_details`,
      type: "date_field",
      eim: hasEim("a8908_14_51_b_details", fragment_params),
      label: "If yes, date of conviction(s) ",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-a8908_14_51_b`]: "yes"
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid date",
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_51_b_details` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_licence_heading`,
      type: "form_paragraph",
      value: "c) Because you answered yes to a) or b), provide the following:",
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $or: [
              {
                [`${prefix}-a8908_14_51_a`]: "yes"
              },
              {
                [`${prefix}-a8908_14_51_b`]: "yes"
              }
            ]
          }
        ]
      }
    }
  ].filter(({ should_compile }) => should_compile || should_compile === undefined);

  removeShouldCompile(fields);
  return applyDisplayIf(fields, display_if);
};
