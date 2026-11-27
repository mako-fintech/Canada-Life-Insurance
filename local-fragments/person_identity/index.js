/**
 * Identity of one person (investors; owners, payor, trustee and child policy owner by party).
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
 */
import { applyDisplayIf } from "fragment-utils/applyDisplayIf/index.js";
import { hasEim } from "fragment-utils/hasEim/index.js";
import { removeShouldCompile } from "fragment-utils/removeShouldCompile/index.js";

export default function personIdentity({ fragment_params, display_if }) {
  const { prefix, required, has_eim, draft = false, is_client = false, is_joint_insured = false, party = "investor" } = fragment_params;

  // The draft copy starts from the picked record; a client role starts from the advisor's draft
  const recordOrDraftBinding = (field) => {
    if (draft) {
      return [{ copy_value: `context.${prefix.replace("draft-", "")}-record_${field}` }];
    }
    if (is_client) {
      return [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-${field}` }];
    }
    return undefined;
  };

  let fields = [
    {
      id: `${prefix}-identity_heading`,
      type: "form_paragraph",
      value: "Information about the first insured",
      style: "background: #D5E8F9; padding: 8px; border-radius: 4px; border-left: 3px solid #2D8DE2; margin-bottom: 12px; display: inline-block; font-weight: bold; font-size: 14px;",
      display_if: {
        "context.application_form": "17-8921"
      },
      should_compile: (party === "investor") && (!is_joint_insured)
    },
    {
      id: `${prefix}-name`,
      type: "name_field",
      title: "Name",
      label: {
        first_name: "First name",
        last_name: "Last name"
      },
      required: required,
      errors: {
        first_name_required: "Required",
        last_name_required: "Required",
        field_required: "Required"
      },
      should_compile: (party === "investor") && (!is_joint_insured),
      eim: hasEim("name", fragment_params),
      binding: recordOrDraftBinding("name"),
      editable: draft || is_client ? true : undefined
    },
    {
      id: `${prefix}-middle_name`,
      type: "free_text_field",
      label: "Middle name",
      max_length: 52,
      should_compile: (party === "investor") && (!is_joint_insured),
      eim: hasEim("middle_name", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-middle_name` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-birthdate`,
      type: "date_field",
      label: "Date of birth",
      validation: {
        age_gte: 0
      },
      required: required,
      errors: {
        invalid_value: "Enter a valid date",
        field_required: "Required"
      },
      should_compile: (party === "investor") && (!is_joint_insured),
      eim: hasEim("birthdate", fragment_params),
      binding: recordOrDraftBinding("birthdate"),
      editable: draft || is_client ? true : undefined
    },
    {
      id: `${prefix}-age_ifl`,
      type: "iframe_loader",
      src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
      height: "0px",
      input_mapping: {
        birthdate: `${prefix}-birthdate`
      },
      meta_data: {
        onRegistered: "inputData = inputData || {}; var b = inputData.birthdate; if (!b) { return null; } var p = String(b).split('-'); if (p.length !== 3) { return null; } var now = new Date(); var age = now.getFullYear() - parseInt(p[0], 10); var m = now.getMonth() + 1 - parseInt(p[1], 10); if (m < 0 || (m === 0 && now.getDate() < parseInt(p[2], 10))) { age = age - 1; } return age;",
        onUpdated: "inputData = inputData || {}; var b = inputData.birthdate; if (!b) { return null; } var p = String(b).split('-'); if (p.length !== 3) { return null; } var now = new Date(); var age = now.getFullYear() - parseInt(p[0], 10); var m = now.getMonth() + 1 - parseInt(p[1], 10); if (m < 0 || (m === 0 && now.getDate() < parseInt(p[2], 10))) { age = age - 1; } return age;"
      },
      should_compile: party === "investor"
    },
    {
      errors: {
        field_required: "Required"
      },
      id: `${prefix}-sex`,
      options: [
        {
          label: "Male",
          value: "male"
        },
        {
          label: "Female",
          value: "female"
        }
      ],
      required: required,
      title: "Gender",
      type: "radio_group",
      should_compile: (party === "investor") && (is_joint_insured),
      eim: has_eim ? {
        field_key: "investor-sex",
        pipeline_association_label: "Investor 2"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-sex` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-sex`,
      type: "radio_group",
      title: "Gender",
      options: [
        {
          value: "male",
          label: "Male"
        },
        {
          value: "female",
          label: "Female"
        }
      ],
      required: required,
      errors: {
        field_required: "Required"
      },
      should_compile: (party === "investor") && (!is_joint_insured),
      eim: hasEim("sex", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-sex` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      errors: {
        field_required: "Required",
        invalid_value: "Enter a valid value"
      },
      id: `${prefix}-sin`,
      label: "Social insurance number (SIN)",
      required: required,
      type: "free_text_field",
      validation: "sin",
      should_compile: (party === "investor") && (is_joint_insured),
      eim: has_eim ? {
        field_key: "investor-sin",
        pipeline_association_label: "Investor 2"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-sin` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-sin`,
      type: "free_text_field",
      label: "Social insurance number (SIN)",
      validation: "sin",
      required: required,
      errors: {
        invalid_value: "Enter a valid value",
        field_required: "Required"
      },
      should_compile: (party === "investor") && (!is_joint_insured),
      eim: hasEim("sin", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-sin` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      display_if: {
        "context.application_form": "17-8908"
      },
      errors: {
        field_required: "Required"
      },
      id: `${prefix}-marital_status`,
      options: [
        {
          label: "Single",
          value: "single"
        },
        {
          label: "Married",
          value: "married"
        },
        {
          label: "Common-law",
          value: "common_law"
        },
        {
          label: "Widow or widower",
          value: "widowed"
        },
        {
          label: "Separated",
          value: "separated"
        },
        {
          label: "Divorced",
          value: "divorced"
        }
      ],
      required: required,
      title: "Marital status",
      type: "radio_group",
      should_compile: (party === "investor") && (is_joint_insured),
      eim: has_eim ? {
        field_key: "investor-marital_status",
        pipeline_association_label: "Investor 2"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-marital_status` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-marital_status`,
      type: "radio_group",
      title: "Marital status",
      options: [
        {
          value: "single",
          label: "Single"
        },
        {
          value: "married",
          label: "Married"
        },
        {
          value: "common_law",
          label: "Common-law"
        },
        {
          value: "widowed",
          label: "Widow or widower"
        },
        {
          value: "separated",
          label: "Separated"
        },
        {
          value: "divorced",
          label: "Divorced"
        }
      ],
      required: required,
      errors: {
        field_required: "Required"
      },
      display_if: {
        "context.application_form": "17-8908"
      },
      should_compile: (party === "investor") && (!is_joint_insured),
      eim: hasEim("marital_status", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-marital_status` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      display_if: {
        "context.application_form": "17-8908"
      },
      errors: {
        field_required: "Required"
      },
      id: `${prefix}-residence_jurisdiction`,
      label: "Province or state, and country of residence",
      max_length: 52,
      required: required,
      type: "free_text_field",
      should_compile: (party === "investor") && (is_joint_insured),
      eim: has_eim ? {
        field_key: "investor-residence_jurisdiction",
        pipeline_association_label: "Investor 2"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-residence_jurisdiction` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-residence_jurisdiction`,
      type: "free_text_field",
      label: "Province or state, and country of residence",
      required: required,
      errors: {
        field_required: "Required"
      },
      max_length: 52,
      display_if: {
        "context.application_form": "17-8908"
      },
      should_compile: (party === "investor") && (!is_joint_insured),
      eim: hasEim("residence_jurisdiction", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-residence_jurisdiction` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      display_if: {
        "context.application_form": "17-8908"
      },
      errors: {
        field_required: "Required"
      },
      id: `${prefix}-birth_jurisdiction`,
      label: "Province or state, and country of birth",
      max_length: 41,
      required: required,
      type: "free_text_field",
      should_compile: (party === "investor") && (is_joint_insured),
      eim: has_eim ? {
        field_key: "investor-birth_jurisdiction",
        pipeline_association_label: "Investor 2"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-birth_jurisdiction` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-birth_jurisdiction`,
      type: "free_text_field",
      label: "Province or state, and country of birth",
      required: required,
      errors: {
        field_required: "Required"
      },
      max_length: 41,
      display_if: {
        "context.application_form": "17-8908"
      },
      should_compile: (party === "investor") && (!is_joint_insured),
      eim: hasEim("birth_jurisdiction", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-birth_jurisdiction` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      display_if: {
        "context.application_form": "17-8921"
      },
      errors: {
        field_required: "Required"
      },
      id: `${prefix}-birthplace`,
      options: [
        {
          label: "Canada, indicate province:",
          value: "canada"
        },
        {
          label: "U.S., indicate state:",
          value: "us"
        },
        {
          label: "Other, indicate country:",
          value: "other"
        }
      ],
      required: required,
      title: "Where were you born?",
      type: "radio_group",
      should_compile: (party === "investor") && (is_joint_insured),
      eim: has_eim ? {
        field_key: "investor-birthplace",
        pipeline_association_label: "Investor 2"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-birthplace` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-birthplace`,
      type: "radio_group",
      title: "Where were you born?",
      options: [
        {
          value: "canada",
          label: "Canada, indicate province:"
        },
        {
          value: "us",
          label: "U.S., indicate state:"
        },
        {
          value: "other",
          label: "Other, indicate country:"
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
      eim: hasEim("birthplace", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-birthplace` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            [`${prefix}-birthplace`]: "canada"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      id: `${prefix}-birth_province`,
      label: "Province",
      options: [
        {
          label: "Alberta",
          value: "Alberta"
        },
        {
          label: "British Columbia",
          value: "British Columbia"
        },
        {
          label: "Manitoba",
          value: "Manitoba"
        },
        {
          label: "New Brunswick",
          value: "New Brunswick"
        },
        {
          label: "Newfoundland and Labrador",
          value: "Newfoundland and Labrador"
        },
        {
          label: "Northwest Territories",
          value: "Northwest Territories"
        },
        {
          label: "Nova Scotia",
          value: "Nova Scotia"
        },
        {
          label: "Nunavut",
          value: "Nunavut"
        },
        {
          label: "Ontario",
          value: "Ontario"
        },
        {
          label: "Prince Edward Island",
          value: "Prince Edward Island"
        },
        {
          label: "Quebec",
          value: "Quebec"
        },
        {
          label: "Saskatchewan",
          value: "Saskatchewan"
        },
        {
          label: "Yukon",
          value: "Yukon"
        }
      ],
      required: required,
      type: "dropdown",
      should_compile: (party === "investor") && (is_joint_insured),
      eim: has_eim ? {
        field_key: "investor-birth_province",
        pipeline_association_label: "Investor 2"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-birth_province` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-birth_province`,
      type: "dropdown",
      label: "Province",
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
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            [`${prefix}-birthplace`]: "canada"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      should_compile: (party === "investor") && (!is_joint_insured),
      eim: hasEim("birth_province", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-birth_province` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            [`${prefix}-birthplace`]: "us"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      id: `${prefix}-birth_state`,
      label: "State",
      options: [
        {
          label: "Alabama",
          value: "Alabama"
        },
        {
          label: "Alaska",
          value: "Alaska"
        },
        {
          label: "Arizona",
          value: "Arizona"
        },
        {
          label: "Arkansas",
          value: "Arkansas"
        },
        {
          label: "California",
          value: "California"
        },
        {
          label: "Colorado",
          value: "Colorado"
        },
        {
          label: "Connecticut",
          value: "Connecticut"
        },
        {
          label: "Delaware",
          value: "Delaware"
        },
        {
          label: "District of Columbia",
          value: "District of Columbia"
        },
        {
          label: "Florida",
          value: "Florida"
        },
        {
          label: "Georgia",
          value: "Georgia"
        },
        {
          label: "Hawaii",
          value: "Hawaii"
        },
        {
          label: "Idaho",
          value: "Idaho"
        },
        {
          label: "Illinois",
          value: "Illinois"
        },
        {
          label: "Indiana",
          value: "Indiana"
        },
        {
          label: "Iowa",
          value: "Iowa"
        },
        {
          label: "Kansas",
          value: "Kansas"
        },
        {
          label: "Kentucky",
          value: "Kentucky"
        },
        {
          label: "Louisiana",
          value: "Louisiana"
        },
        {
          label: "Maine",
          value: "Maine"
        },
        {
          label: "Maryland",
          value: "Maryland"
        },
        {
          label: "Massachusetts",
          value: "Massachusetts"
        },
        {
          label: "Michigan",
          value: "Michigan"
        },
        {
          label: "Minnesota",
          value: "Minnesota"
        },
        {
          label: "Mississippi",
          value: "Mississippi"
        },
        {
          label: "Missouri",
          value: "Missouri"
        },
        {
          label: "Montana",
          value: "Montana"
        },
        {
          label: "Nebraska",
          value: "Nebraska"
        },
        {
          label: "Nevada",
          value: "Nevada"
        },
        {
          label: "New Hampshire",
          value: "New Hampshire"
        },
        {
          label: "New Jersey",
          value: "New Jersey"
        },
        {
          label: "New Mexico",
          value: "New Mexico"
        },
        {
          label: "New York",
          value: "New York"
        },
        {
          label: "North Carolina",
          value: "North Carolina"
        },
        {
          label: "North Dakota",
          value: "North Dakota"
        },
        {
          label: "Ohio",
          value: "Ohio"
        },
        {
          label: "Oklahoma",
          value: "Oklahoma"
        },
        {
          label: "Oregon",
          value: "Oregon"
        },
        {
          label: "Pennsylvania",
          value: "Pennsylvania"
        },
        {
          label: "Rhode Island",
          value: "Rhode Island"
        },
        {
          label: "South Carolina",
          value: "South Carolina"
        },
        {
          label: "South Dakota",
          value: "South Dakota"
        },
        {
          label: "Tennessee",
          value: "Tennessee"
        },
        {
          label: "Texas",
          value: "Texas"
        },
        {
          label: "Utah",
          value: "Utah"
        },
        {
          label: "Vermont",
          value: "Vermont"
        },
        {
          label: "Virginia",
          value: "Virginia"
        },
        {
          label: "Washington",
          value: "Washington"
        },
        {
          label: "West Virginia",
          value: "West Virginia"
        },
        {
          label: "Wisconsin",
          value: "Wisconsin"
        },
        {
          label: "Wyoming",
          value: "Wyoming"
        },
        {
          label: "American Samoa",
          value: "American Samoa"
        },
        {
          label: "Guam",
          value: "Guam"
        },
        {
          label: "Northern Mariana Islands",
          value: "Northern Mariana Islands"
        },
        {
          label: "Puerto Rico",
          value: "Puerto Rico"
        },
        {
          label: "U.S. Virgin Islands",
          value: "U.S. Virgin Islands"
        }
      ],
      required: required,
      type: "dropdown",
      should_compile: (party === "investor") && (is_joint_insured),
      eim: has_eim ? {
        field_key: "investor-birth_state",
        pipeline_association_label: "Investor 2"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-birth_state` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-birth_state`,
      type: "dropdown",
      label: "State",
      options: [
        {
          value: "Alabama",
          label: "Alabama"
        },
        {
          value: "Alaska",
          label: "Alaska"
        },
        {
          value: "Arizona",
          label: "Arizona"
        },
        {
          value: "Arkansas",
          label: "Arkansas"
        },
        {
          value: "California",
          label: "California"
        },
        {
          value: "Colorado",
          label: "Colorado"
        },
        {
          value: "Connecticut",
          label: "Connecticut"
        },
        {
          value: "Delaware",
          label: "Delaware"
        },
        {
          value: "District of Columbia",
          label: "District of Columbia"
        },
        {
          value: "Florida",
          label: "Florida"
        },
        {
          value: "Georgia",
          label: "Georgia"
        },
        {
          value: "Hawaii",
          label: "Hawaii"
        },
        {
          value: "Idaho",
          label: "Idaho"
        },
        {
          value: "Illinois",
          label: "Illinois"
        },
        {
          value: "Indiana",
          label: "Indiana"
        },
        {
          value: "Iowa",
          label: "Iowa"
        },
        {
          value: "Kansas",
          label: "Kansas"
        },
        {
          value: "Kentucky",
          label: "Kentucky"
        },
        {
          value: "Louisiana",
          label: "Louisiana"
        },
        {
          value: "Maine",
          label: "Maine"
        },
        {
          value: "Maryland",
          label: "Maryland"
        },
        {
          value: "Massachusetts",
          label: "Massachusetts"
        },
        {
          value: "Michigan",
          label: "Michigan"
        },
        {
          value: "Minnesota",
          label: "Minnesota"
        },
        {
          value: "Mississippi",
          label: "Mississippi"
        },
        {
          value: "Missouri",
          label: "Missouri"
        },
        {
          value: "Montana",
          label: "Montana"
        },
        {
          value: "Nebraska",
          label: "Nebraska"
        },
        {
          value: "Nevada",
          label: "Nevada"
        },
        {
          value: "New Hampshire",
          label: "New Hampshire"
        },
        {
          value: "New Jersey",
          label: "New Jersey"
        },
        {
          value: "New Mexico",
          label: "New Mexico"
        },
        {
          value: "New York",
          label: "New York"
        },
        {
          value: "North Carolina",
          label: "North Carolina"
        },
        {
          value: "North Dakota",
          label: "North Dakota"
        },
        {
          value: "Ohio",
          label: "Ohio"
        },
        {
          value: "Oklahoma",
          label: "Oklahoma"
        },
        {
          value: "Oregon",
          label: "Oregon"
        },
        {
          value: "Pennsylvania",
          label: "Pennsylvania"
        },
        {
          value: "Rhode Island",
          label: "Rhode Island"
        },
        {
          value: "South Carolina",
          label: "South Carolina"
        },
        {
          value: "South Dakota",
          label: "South Dakota"
        },
        {
          value: "Tennessee",
          label: "Tennessee"
        },
        {
          value: "Texas",
          label: "Texas"
        },
        {
          value: "Utah",
          label: "Utah"
        },
        {
          value: "Vermont",
          label: "Vermont"
        },
        {
          value: "Virginia",
          label: "Virginia"
        },
        {
          value: "Washington",
          label: "Washington"
        },
        {
          value: "West Virginia",
          label: "West Virginia"
        },
        {
          value: "Wisconsin",
          label: "Wisconsin"
        },
        {
          value: "Wyoming",
          label: "Wyoming"
        },
        {
          value: "American Samoa",
          label: "American Samoa"
        },
        {
          value: "Guam",
          label: "Guam"
        },
        {
          value: "Northern Mariana Islands",
          label: "Northern Mariana Islands"
        },
        {
          value: "Puerto Rico",
          label: "Puerto Rico"
        },
        {
          value: "U.S. Virgin Islands",
          label: "U.S. Virgin Islands"
        }
      ],
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            [`${prefix}-birthplace`]: "us"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      should_compile: (party === "investor") && (!is_joint_insured),
      eim: hasEim("birth_state", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-birth_state` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-birth_country_fragment`,
      type: "fragment_inclusion",
      fragment_name: "devops-fragments/general/country_list",
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            [`${prefix}-birthplace`]: "other"
          }
        ]
      },
      should_compile: (party === "investor") && (is_joint_insured),
      fragment_params: {
        id: `${prefix}-birth_country`,
        label: "Country",
        required: required,
        required_error_message: "Required",
        eim: hasEim("birth_country", fragment_params),
      },
    },
    {
      id: `${prefix}-birth_country_fragment`,
      type: "fragment_inclusion",
      fragment_name: "devops-fragments/general/country_list",
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            [`${prefix}-birthplace`]: "other"
          }
        ]
      },
      should_compile: (party === "investor") && (!is_joint_insured),
      fragment_params: {
        id: `${prefix}-birth_country`,
        label: "Country",
        required: required,
        required_error_message: "Required",
        eim: hasEim("birth_country", fragment_params),
      },
    },
    {
      display_if: {
        "context.application_form": "17-8908"
      },
      id: `${prefix}-f8_identity_heading`,
      type: "form_paragraph",
      value: "Second proposed insured",
      style: "background: #D5E8F9; padding: 8px; border-radius: 4px; border-left: 3px solid #2D8DE2; margin-bottom: 12px; display: inline-block; font-weight: bold; font-size: 14px;",
      should_compile: (party === "investor") && (is_joint_insured)
    },
    {
      id: `${prefix}-f8_identity_heading`,
      type: "form_paragraph",
      value: "First proposed insured",
      style: "background: #D5E8F9; padding: 8px; border-radius: 4px; border-left: 3px solid #2D8DE2; margin-bottom: 12px; display: inline-block; font-weight: bold; font-size: 14px;",
      display_if: {
        "context.application_form": "17-8908"
      },
      should_compile: (party === "investor") && (!is_joint_insured)
    },
    {
      display_if: {
        "context.application_form": "17-8921"
      },
      id: `${prefix}-identity_heading`,
      type: "form_paragraph",
      value: "Information about the joint insured",
      style: "background: #D5E8F9; padding: 8px; border-radius: 4px; border-left: 3px solid #2D8DE2; margin-bottom: 12px; display: inline-block; font-weight: bold; font-size: 14px;",
      should_compile: (party === "investor") && (is_joint_insured)
    },
    {
      errors: {
        field_required: "Required",
        first_name_required: "Required",
        last_name_required: "Required"
      },
      id: `${prefix}-name`,
      label: {
        first_name: "First name",
        last_name: "Last name"
      },
      required: required,
      title: "Name",
      type: "name_field",
      should_compile: (party === "investor") && (is_joint_insured),
      eim: has_eim ? {
        field_key: "investor-name",
        pipeline_association_label: "Investor 2"
      } : undefined,
      binding: recordOrDraftBinding("name"),
      editable: draft || is_client ? true : undefined
    },
    {
      id: `${prefix}-middle_name`,
      label: "Middle name",
      max_length: 52,
      type: "free_text_field",
      should_compile: (party === "investor") && (is_joint_insured),
      eim: has_eim ? {
        field_key: "investor-middle_name",
        pipeline_association_label: "Investor 2"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-middle_name` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      errors: {
        field_required: "Required",
        invalid_value: "Enter a valid date"
      },
      id: `${prefix}-birthdate`,
      label: "Date of birth",
      required: required,
      type: "date_field",
      validation: {
        age_gte: 0
      },
      should_compile: (party === "investor") && (is_joint_insured),
      eim: has_eim ? {
        field_key: "investor-birthdate",
        pipeline_association_label: "Investor 2"
      } : undefined,
      binding: recordOrDraftBinding("birthdate"),
      editable: draft || is_client ? true : undefined
    },
    {
      id: `${prefix}-name`,
      type: "name_field",
      title: "Name",
      label: {
        first_name: "First name",
        last_name: "Last name"
      },
      required: required,
      display_if: {
        $and: [
          {
            [`${draft ? "draft-" : ""}policy-owner_kind`]: "person"
          },
          {
            [`${prefix}-type`]: "as_named"
          }
        ]
      },
      errors: {
        first_name_required: "Required",
        last_name_required: "Required",
        field_required: "Required"
      },
      should_compile: party === "owner",
      eim: has_eim ? {
        field_key: "policy-owner_1_name",
        pipeline_association_label: "Policy"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-name` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-middle_name`,
      type: "free_text_field",
      label: "Middle name",
      display_if: {
        $and: [
          {
            [`${draft ? "draft-" : ""}policy-owner_kind`]: "person"
          },
          {
            [`${prefix}-type`]: "as_named"
          }
        ]
      },
      max_length: 53,
      should_compile: party === "owner",
      eim: has_eim ? {
        field_key: "policy-owner_1_middle_name",
        pipeline_association_label: "Policy"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-middle_name` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-birthdate`,
      type: "date_field",
      label: "Date of birth",
      validation: {
        age_gte: 0
      },
      required: required,
      display_if: {
        $and: [
          {
            [`${draft ? "draft-" : ""}policy-owner_kind`]: "person"
          },
          {
            [`${prefix}-type`]: "as_named"
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid date",
        field_required: "Required"
      },
      should_compile: party === "owner",
      eim: has_eim ? {
        field_key: "policy-owner_1_birthdate",
        pipeline_association_label: "Policy"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-birthdate` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-sex`,
      type: "radio_group",
      title: "Gender",
      options: [
        {
          value: "male",
          label: "Male"
        },
        {
          value: "female",
          label: "Female"
        }
      ],
      required: required,
      display_if: {
        $and: [
          {
            [`${draft ? "draft-" : ""}policy-owner_kind`]: "person"
          },
          {
            [`${prefix}-type`]: "as_named"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      should_compile: party === "owner",
      eim: has_eim ? {
        field_key: "policy-owner_1_sex",
        pipeline_association_label: "Policy"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-sex` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-sin`,
      type: "free_text_field",
      label: "Social insurance number (SIN)",
      validation: "sin",
      required: required,
      display_if: {
        $and: [
          {
            [`${draft ? "draft-" : ""}policy-owner_kind`]: "person"
          },
          {
            [`${prefix}-type`]: "as_named"
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid value",
        field_required: "Required"
      },
      should_compile: party === "owner",
      eim: has_eim ? {
        field_key: "policy-owner_1_sin",
        pipeline_association_label: "Policy"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-sin` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-relationship`,
      type: "free_text_field",
      label: "Relationship to the first insured person",
      required: required,
      display_if: {
        $and: [
          {
            [`${draft ? "draft-" : ""}policy-owner_kind`]: "person"
          },
          {
            [`${prefix}-type`]: "as_named"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 53,
      should_compile: party === "owner",
      eim: has_eim ? {
        field_key: "policy-owner_1_relationship",
        pipeline_association_label: "Policy"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-relationship` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-name`,
      type: "name_field",
      title: "Name",
      label: {
        first_name: "First name",
        last_name: "Last name"
      },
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
            [`${prefix}-type`]: "as_named"
          }
        ]
      },
      errors: {
        first_name_required: "Required",
        last_name_required: "Required",
        field_required: "Required"
      },
      should_compile: party === "joint_owner",
      eim: has_eim ? {
        field_key: "policy-owner_2_name",
        pipeline_association_label: "Policy"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-name` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-middle_name`,
      type: "free_text_field",
      label: "Middle name",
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
            [`${prefix}-type`]: "as_named"
          }
        ]
      },
      max_length: 53,
      should_compile: party === "joint_owner",
      eim: has_eim ? {
        field_key: "policy-owner_2_middle_name",
        pipeline_association_label: "Policy"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-middle_name` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-birthdate`,
      type: "date_field",
      label: "Date of birth",
      validation: {
        age_gte: 0
      },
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
            [`${prefix}-type`]: "as_named"
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid date",
        field_required: "Required"
      },
      should_compile: party === "joint_owner",
      eim: has_eim ? {
        field_key: "policy-owner_2_birthdate",
        pipeline_association_label: "Policy"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-birthdate` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-sex`,
      type: "radio_group",
      title: "Gender",
      options: [
        {
          value: "male",
          label: "Male"
        },
        {
          value: "female",
          label: "Female"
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
            [`${prefix}-type`]: "as_named"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      should_compile: party === "joint_owner",
      eim: has_eim ? {
        field_key: "policy-owner_2_sex",
        pipeline_association_label: "Policy"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-sex` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-sin`,
      type: "free_text_field",
      label: "Social insurance number (SIN)",
      validation: "sin",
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
            [`${prefix}-type`]: "as_named"
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid value",
        field_required: "Required"
      },
      should_compile: party === "joint_owner",
      eim: has_eim ? {
        field_key: "policy-owner_2_sin",
        pipeline_association_label: "Policy"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-sin` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-relationship`,
      type: "free_text_field",
      label: "Relationship to the first insured person",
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
            [`${prefix}-type`]: "as_named"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 53,
      should_compile: party === "joint_owner",
      eim: has_eim ? {
        field_key: "policy-owner_2_relationship",
        pipeline_association_label: "Policy"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-relationship` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-name`,
      type: "name_field",
      title: "Name",
      label: {
        first_name: "First name",
        last_name: "Last name"
      },
      required: required,
      display_if: {
        [`${draft ? "draft-" : ""}policy-waiver_insured`]: "named_person"
      },
      errors: {
        first_name_required: "Required",
        last_name_required: "Required",
        field_required: "Required"
      },
      should_compile: party === "payor",
      eim: has_eim ? {
        field_key: "policy-waiver_person_name",
        pipeline_association_label: "Policy"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-name` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-middle_name`,
      type: "free_text_field",
      label: "Middle name",
      display_if: {
        [`${draft ? "draft-" : ""}policy-waiver_insured`]: "named_person"
      },
      max_length: 52,
      should_compile: party === "payor",
      eim: has_eim ? {
        field_key: "policy-waiver_person_middle_name",
        pipeline_association_label: "Policy"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-middle_name` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-birthdate`,
      type: "date_field",
      label: "Date of birth",
      validation: {
        age_gte: 0
      },
      required: required,
      display_if: {
        [`${draft ? "draft-" : ""}policy-waiver_insured`]: "named_person"
      },
      errors: {
        invalid_value: "Enter a valid date",
        field_required: "Required"
      },
      should_compile: party === "payor",
      eim: has_eim ? {
        field_key: "policy-waiver_person_birthdate",
        pipeline_association_label: "Policy"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-birthdate` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-sex`,
      type: "radio_group",
      title: "Gender",
      options: [
        {
          value: "male",
          label: "Male"
        },
        {
          value: "female",
          label: "Female"
        }
      ],
      required: required,
      display_if: {
        [`${draft ? "draft-" : ""}policy-waiver_insured`]: "named_person"
      },
      errors: {
        field_required: "Required"
      },
      should_compile: party === "payor",
      eim: has_eim ? {
        field_key: "policy-waiver_person_sex",
        pipeline_association_label: "Policy"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-sex` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-sin`,
      type: "free_text_field",
      label: "Social insurance number (SIN)",
      validation: "sin",
      required: required,
      display_if: {
        [`${draft ? "draft-" : ""}policy-waiver_insured`]: "named_person"
      },
      errors: {
        invalid_value: "Enter a valid value",
        field_required: "Required"
      },
      should_compile: party === "payor",
      eim: has_eim ? {
        field_key: "policy-waiver_person_sin",
        pipeline_association_label: "Policy"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-sin` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-relationship`,
      type: "free_text_field",
      label: "Relationship to the first insured person",
      required: required,
      display_if: {
        [`${draft ? "draft-" : ""}policy-waiver_insured`]: "named_person"
      },
      errors: {
        field_required: "Required"
      },
      max_length: 41,
      should_compile: party === "payor",
      eim: has_eim ? {
        field_key: "policy-waiver_person_relationship",
        pipeline_association_label: "Policy"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-relationship` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-residence_jurisdiction`,
      type: "free_text_field",
      label: "Province or state, and country of residence",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${draft ? "draft-" : ""}policy-waiver_insured`]: "named_person"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 52,
      should_compile: party === "payor",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-residence_jurisdiction` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-birth_jurisdiction`,
      type: "free_text_field",
      label: "Province or state, and country of birth",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${draft ? "draft-" : ""}policy-waiver_insured`]: "named_person"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 41,
      should_compile: party === "payor",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-birth_jurisdiction` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-name`,
      type: "name_field",
      title: "Name of trustee",
      label: {
        first_name: "First name",
        last_name: "Last name"
      },
      required: required,
      display_if: {
        [`${draft ? "draft-" : ""}policy-minor_trustee`]: "yes"
      },
      errors: {
        first_name_required: "Required",
        last_name_required: "Required",
        field_required: "Required"
      },
      should_compile: party === "trustee",
      eim: has_eim ? {
        field_key: "policy-minor_trustee_name",
        pipeline_association_label: "Policy"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-name` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-middle_name`,
      type: "free_text_field",
      label: "Middle name",
      display_if: {
        [`${draft ? "draft-" : ""}policy-minor_trustee`]: "yes"
      },
      max_length: 50,
      should_compile: party === "trustee",
      eim: has_eim ? {
        field_key: "policy-minor_trustee_middle_name",
        pipeline_association_label: "Policy"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-middle_name` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-relationship`,
      type: "free_text_field",
      label: "Relationship to first insured person",
      required: required,
      display_if: {
        [`${draft ? "draft-" : ""}policy-minor_trustee`]: "yes"
      },
      errors: {
        field_required: "Required"
      },
      max_length: 50,
      should_compile: party === "trustee",
      eim: has_eim ? {
        field_key: "policy-minor_trustee_relationship",
        pipeline_association_label: "Policy"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-relationship` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-name`,
      type: "name_field",
      title: "Name",
      label: {
        first_name: "First name",
        last_name: "Last name"
      },
      required: required,
      display_if: {
        $and: [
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
                    [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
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
                    [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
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
                    [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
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
                    [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
                  }
                ]
              }
            ]
          },
          {
            [`${draft ? "draft-" : ""}policy-a8908_child_owner`]: "other"
          }
        ]
      },
      errors: {
        first_name_required: "Required",
        last_name_required: "Required",
        field_required: "Required"
      },
      should_compile: party === "child_policy_owner",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-name` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-middle_name`,
      type: "free_text_field",
      label: "Middle name",
      display_if: {
        $and: [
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
                    [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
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
                    [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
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
                    [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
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
                    [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
                  }
                ]
              }
            ]
          },
          {
            [`${draft ? "draft-" : ""}policy-a8908_child_owner`]: "other"
          }
        ]
      },
      max_length: 52,
      should_compile: party === "child_policy_owner",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-middle_name` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-birthdate`,
      type: "date_field",
      label: "Date of birth",
      required: required,
      display_if: {
        $and: [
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
                    [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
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
                    [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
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
                    [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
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
                    [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
                  }
                ]
              }
            ]
          },
          {
            [`${draft ? "draft-" : ""}policy-a8908_child_owner`]: "other"
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid date",
        field_required: "Required"
      },
      should_compile: party === "child_policy_owner",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-birthdate` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-sex`,
      type: "radio_group",
      title: "Gender",
      options: [
        {
          value: "male",
          label: "Male"
        },
        {
          value: "female",
          label: "Female"
        }
      ],
      required: required,
      display_if: {
        $and: [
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
                    [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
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
                    [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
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
                    [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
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
                    [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
                  }
                ]
              }
            ]
          },
          {
            [`${draft ? "draft-" : ""}policy-a8908_child_owner`]: "other"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      should_compile: party === "child_policy_owner",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-sex` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-citizen`,
      type: "radio_group",
      title: "Is the owner a Canadian citizen or permanent resident?",
      options: [
        {
          value: "yes",
          label: "Yes"
        },
        {
          value: "no",
          label: "No, provide details"
        }
      ],
      required: required,
      display_if: {
        $and: [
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
                    [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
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
                    [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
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
                    [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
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
                    [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
                  }
                ]
              }
            ]
          },
          {
            [`${draft ? "draft-" : ""}policy-a8908_child_owner`]: "other"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      should_compile: party === "child_policy_owner",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-citizen` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-citizen_details`,
      type: "free_text_field",
      label: "Details",
      required: required,
      display_if: {
        $and: [
          {
            $and: [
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
                        [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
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
                        [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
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
                        [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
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
                        [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
                      }
                    ]
                  }
                ]
              },
              {
                [`${draft ? "draft-" : ""}policy-a8908_child_owner`]: "other"
              }
            ]
          },
          {
            [`${prefix}-citizen`]: "no"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 69,
      should_compile: party === "child_policy_owner",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-citizen_details` }] : undefined,
      editable: is_client ? true : undefined
    }
  ].filter(({ should_compile }) => should_compile || should_compile === undefined);

  removeShouldCompile(fields);
  return applyDisplayIf(fields, display_if);
}
