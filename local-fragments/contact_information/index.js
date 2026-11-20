/**
 * Contact information for one person (address, phones, best time, email).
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
      id: `${prefix}-mailing_address`,
      type: "address_field",
      title: "Your mailing address (street number and name, or P.O. box)",
      required: required,
      errors: {
        field_required: "Required"
      },
      should_compile: (party === "investor") && (!is_joint_insured),
      eim: hasEim("mailing_address", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-mailing_address` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-mailing_address_line`,
      type: "iframe_loader",
      src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
      height: "0px",
      input_mapping: {
        address: `${prefix}-mailing_address`
      },
      meta_data: {
        onRegistered: "inputData = inputData || {}; var a = inputData.address || {}; var num = [a.unit_number, a.building_number].filter(function (x) { return !!x; }).join('-'); var line = [num, a.street_name].filter(function (x) { return !!x; }).join(' '); return line || null;",
        onUpdated: "inputData = inputData || {}; var a = inputData.address || {}; var num = [a.unit_number, a.building_number].filter(function (x) { return !!x; }).join('-'); var line = [num, a.street_name].filter(function (x) { return !!x; }).join(' '); return line || null;"
      },
      should_compile: party === "investor"
    },
    {
      id: `${prefix}-residence_location`,
      label: "The physical location of your residence, if your mailing address is a P.O. box, RR# or general delivery",
      max_length: 95,
      type: "free_text_field",
      should_compile: (party === "investor") && (is_joint_insured),
      eim: has_eim ? {
        field_key: "investor-residence_location",
        pipeline_association_label: "Investor 2"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-residence_location` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-residence_location`,
      type: "free_text_field",
      label: "The physical location of your residence, if your mailing address is a P.O. box, RR# or general delivery",
      max_length: 95,
      should_compile: (party === "investor") && (!is_joint_insured),
      eim: hasEim("residence_location", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-residence_location` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      errors: {
        field_required: "Required"
      },
      id: `${prefix}-best_phone`,
      options: [
        {
          label: "Home phone",
          value: "home"
        },
        {
          label: "Cell phone",
          value: "cell"
        },
        {
          label: "Work phone",
          value: "work"
        }
      ],
      required: required,
      title: "Best number to call you",
      type: "radio_group",
      should_compile: (party === "investor") && (is_joint_insured),
      eim: has_eim ? {
        field_key: "investor-best_phone",
        pipeline_association_label: "Investor 2"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-best_phone` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-best_phone`,
      type: "radio_group",
      title: "Best number to call you",
      options: [
        {
          value: "home",
          label: "Home phone"
        },
        {
          value: "cell",
          label: "Cell phone"
        },
        {
          value: "work",
          label: "Work phone"
        }
      ],
      required: required,
      errors: {
        field_required: "Required"
      },
      should_compile: (party === "investor") && (!is_joint_insured),
      eim: hasEim("best_phone", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-best_phone` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      errors: {
        field_required: "Required for the best number to call you",
        invalid_phone: "Enter a valid phone number"
      },
      id: `${prefix}-home_phone`,
      label: "Home phone",
      required_if: {
        [`${prefix}-best_phone`]: "home"
      },
      type: "phone_field",
      should_compile: (party === "investor") && (is_joint_insured),
      eim: has_eim ? {
        field_key: "investor-home_phone",
        pipeline_association_label: "Investor 2"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-home_phone` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-home_phone`,
      type: "phone_field",
      label: "Home phone",
      required_if: {
        [`${prefix}-best_phone`]: "home"
      },
      errors: {
        invalid_phone: "Enter a valid phone number",
        field_required: "Required for the best number to call you"
      },
      should_compile: (party === "investor") && (!is_joint_insured),
      eim: hasEim("home_phone", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-home_phone` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      errors: {
        field_required: "Required for the best number to call you",
        invalid_phone: "Enter a valid phone number"
      },
      id: `${prefix}-cell_phone`,
      label: "Cell phone",
      required_if: {
        [`${prefix}-best_phone`]: "cell"
      },
      type: "phone_field",
      should_compile: (party === "investor") && (is_joint_insured),
      eim: has_eim ? {
        field_key: "investor-cell_phone",
        pipeline_association_label: "Investor 2"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-cell_phone` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-cell_phone`,
      type: "phone_field",
      label: "Cell phone",
      required_if: {
        [`${prefix}-best_phone`]: "cell"
      },
      errors: {
        invalid_phone: "Enter a valid phone number",
        field_required: "Required for the best number to call you"
      },
      should_compile: (party === "investor") && (!is_joint_insured),
      eim: hasEim("cell_phone", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-cell_phone` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      errors: {
        field_required: "Required for the best number to call you",
        invalid_phone: "Enter a valid phone number"
      },
      id: `${prefix}-work_phone`,
      label: "Work phone",
      required_if: {
        [`${prefix}-best_phone`]: "work"
      },
      type: "phone_field",
      should_compile: (party === "investor") && (is_joint_insured),
      eim: has_eim ? {
        field_key: "investor-work_phone",
        pipeline_association_label: "Investor 2"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-work_phone` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-work_phone`,
      type: "phone_field",
      label: "Work phone",
      required_if: {
        [`${prefix}-best_phone`]: "work"
      },
      errors: {
        invalid_phone: "Enter a valid phone number",
        field_required: "Required for the best number to call you"
      },
      should_compile: (party === "investor") && (!is_joint_insured),
      eim: hasEim("work_phone", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-work_phone` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-best_time`,
      options: [
        {
          label: "Day",
          value: "day"
        },
        {
          label: "Evening",
          value: "evening"
        }
      ],
      title: "Best time to call you",
      type: "checkbox_group",
      should_compile: (party === "investor") && (is_joint_insured),
      eim: has_eim ? {
        field_key: "investor-best_time",
        pipeline_association_label: "Investor 2"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-best_time` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-best_time`,
      type: "checkbox_group",
      title: "Best time to call you",
      options: [
        {
          value: "day",
          label: "Day"
        },
        {
          value: "evening",
          label: "Evening"
        }
      ],
      should_compile: (party === "investor") && (!is_joint_insured),
      eim: hasEim("best_time", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-best_time` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      errors: {
        field_required: "Required",
        invalid_value: "Enter a valid value"
      },
      id: `${prefix}-email`,
      label: "Email address",
      required: required,
      type: "free_text_field",
      validation: "email",
      should_compile: (party === "investor") && (is_joint_insured),
      eim: has_eim ? {
        field_key: "investor-email",
        pipeline_association_label: "Investor 2"
      } : undefined,
      binding: draft ? [{ copy_value: `context.${prefix.replace("draft-", "")}-record_email` }] : is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-email` }] : undefined,
      editable: draft || is_client ? true : undefined
    },
    {
      id: `${prefix}-email`,
      type: "free_text_field",
      label: "Email address",
      validation: "email",
      required: required,
      errors: {
        invalid_value: "Enter a valid value",
        field_required: "Required"
      },
      should_compile: (party === "investor") && (!is_joint_insured),
      eim: hasEim("email", fragment_params),
      binding: draft ? [{ copy_value: `context.${prefix.replace("draft-", "")}-record_email` }] : is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-email` }] : undefined,
      editable: draft || is_client ? true : undefined
    },
    {
      errors: {
        field_required: "Required"
      },
      id: `${prefix}-mailing_address`,
      required: required,
      title: "Your mailing address (street number and name, or P.O. box)",
      type: "address_field",
      should_compile: (party === "investor") && (is_joint_insured),
      eim: has_eim ? {
        field_key: "investor-mailing_address",
        pipeline_association_label: "Investor 2"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-mailing_address` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-mailing_address`,
      type: "address_field",
      title: "Mailing address (street number and name, or P.O. box)",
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
        field_key: "policy-owner_1_mailing_address",
        pipeline_association_label: "Policy"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-mailing_address` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-mailing_address_line`,
      type: "iframe_loader",
      src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
      height: "0px",
      input_mapping: {
        address: `${prefix}-mailing_address`
      },
      meta_data: {
        onRegistered: "inputData = inputData || {}; var a = inputData.address || {}; var num = [a.unit_number, a.building_number].filter(function (x) { return !!x; }).join('-'); var line = [num, a.street_name].filter(function (x) { return !!x; }).join(' '); return line || null;",
        onUpdated: "inputData = inputData || {}; var a = inputData.address || {}; var num = [a.unit_number, a.building_number].filter(function (x) { return !!x; }).join('-'); var line = [num, a.street_name].filter(function (x) { return !!x; }).join(' '); return line || null;"
      },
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
      should_compile: party === "owner"
    },
    {
      id: `${prefix}-residence_location`,
      type: "free_text_field",
      label: "The physical location of the residence, if the mailing address is a P.O. box, RR# or general delivery",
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
      max_length: 96,
      should_compile: party === "owner",
      eim: has_eim ? {
        field_key: "policy-owner_1_residence_location",
        pipeline_association_label: "Policy"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-residence_location` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-best_phone`,
      type: "radio_group",
      title: "Best number to call",
      options: [
        {
          value: "home",
          label: "Home phone"
        },
        {
          value: "cell",
          label: "Cell phone"
        },
        {
          value: "work",
          label: "Work phone"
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
        field_key: "policy-owner_1_best_phone",
        pipeline_association_label: "Policy"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-best_phone` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-home_phone`,
      type: "phone_field",
      label: "Home phone",
      required_if: {
        [`${prefix}-best_phone`]: "home"
      },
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
        invalid_phone: "Enter a valid phone number",
        field_required: "Required for the best number to call"
      },
      should_compile: party === "owner",
      eim: has_eim ? {
        field_key: "policy-owner_1_home_phone",
        pipeline_association_label: "Policy"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-home_phone` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-cell_phone`,
      type: "phone_field",
      label: "Cell phone",
      required_if: {
        [`${prefix}-best_phone`]: "cell"
      },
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
        invalid_phone: "Enter a valid phone number",
        field_required: "Required for the best number to call"
      },
      should_compile: party === "owner",
      eim: has_eim ? {
        field_key: "policy-owner_1_cell_phone",
        pipeline_association_label: "Policy"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-cell_phone` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-work_phone`,
      type: "phone_field",
      label: "Work phone",
      required_if: {
        [`${prefix}-best_phone`]: "work"
      },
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
        invalid_phone: "Enter a valid phone number",
        field_required: "Required for the best number to call"
      },
      should_compile: party === "owner",
      eim: has_eim ? {
        field_key: "policy-owner_1_work_phone",
        pipeline_association_label: "Policy"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-work_phone` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-best_time`,
      type: "checkbox_group",
      title: "Best time to call",
      options: [
        {
          value: "day",
          label: "Day"
        },
        {
          value: "evening",
          label: "Evening"
        }
      ],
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
      should_compile: party === "owner",
      eim: has_eim ? {
        field_key: "policy-owner_1_best_time",
        pipeline_association_label: "Policy"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-best_time` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-email`,
      type: "free_text_field",
      label: "Email address (needed to send them the application to sign)",
      validation: "email",
      required: required,
      display_if: {
        $or: [
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-owner_kind`]: "person"
              },
              {
                [`${prefix}-type`]: "as_named"
              }
            ]
          },
          {
            [`${draft ? "draft-" : ""}policy-owner_kind`]: "entity"
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid value",
        field_required: "Required"
      },
      should_compile: party === "owner",
      eim: has_eim ? {
        field_key: "policy-owner_1_email",
        pipeline_association_label: "Policy"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-email` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-mailing_address`,
      type: "address_field",
      title: "Mailing address (street number and name, or P.O. box)",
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
        field_key: "policy-owner_2_mailing_address",
        pipeline_association_label: "Policy"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-mailing_address` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-mailing_address_line`,
      type: "iframe_loader",
      src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
      height: "0px",
      input_mapping: {
        address: `${prefix}-mailing_address`
      },
      meta_data: {
        onRegistered: "inputData = inputData || {}; var a = inputData.address || {}; var num = [a.unit_number, a.building_number].filter(function (x) { return !!x; }).join('-'); var line = [num, a.street_name].filter(function (x) { return !!x; }).join(' '); return line || null;",
        onUpdated: "inputData = inputData || {}; var a = inputData.address || {}; var num = [a.unit_number, a.building_number].filter(function (x) { return !!x; }).join('-'); var line = [num, a.street_name].filter(function (x) { return !!x; }).join(' '); return line || null;"
      },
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
      should_compile: party === "joint_owner"
    },
    {
      id: `${prefix}-residence_location`,
      type: "free_text_field",
      label: "The physical location of the residence, if the mailing address is a P.O. box, RR# or general delivery",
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
      max_length: 96,
      should_compile: party === "joint_owner",
      eim: has_eim ? {
        field_key: "policy-owner_2_residence_location",
        pipeline_association_label: "Policy"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-residence_location` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-best_phone`,
      type: "radio_group",
      title: "Best number to call",
      options: [
        {
          value: "home",
          label: "Home phone"
        },
        {
          value: "cell",
          label: "Cell phone"
        },
        {
          value: "work",
          label: "Work phone"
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
        field_key: "policy-owner_2_best_phone",
        pipeline_association_label: "Policy"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-best_phone` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-home_phone`,
      type: "phone_field",
      label: "Home phone",
      required_if: {
        [`${prefix}-best_phone`]: "home"
      },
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
        invalid_phone: "Enter a valid phone number",
        field_required: "Required for the best number to call"
      },
      should_compile: party === "joint_owner",
      eim: has_eim ? {
        field_key: "policy-owner_2_home_phone",
        pipeline_association_label: "Policy"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-home_phone` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-cell_phone`,
      type: "phone_field",
      label: "Cell phone",
      required_if: {
        [`${prefix}-best_phone`]: "cell"
      },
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
        invalid_phone: "Enter a valid phone number",
        field_required: "Required for the best number to call"
      },
      should_compile: party === "joint_owner",
      eim: has_eim ? {
        field_key: "policy-owner_2_cell_phone",
        pipeline_association_label: "Policy"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-cell_phone` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-work_phone`,
      type: "phone_field",
      label: "Work phone",
      required_if: {
        [`${prefix}-best_phone`]: "work"
      },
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
        invalid_phone: "Enter a valid phone number",
        field_required: "Required for the best number to call"
      },
      should_compile: party === "joint_owner",
      eim: has_eim ? {
        field_key: "policy-owner_2_work_phone",
        pipeline_association_label: "Policy"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-work_phone` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-best_time`,
      type: "checkbox_group",
      title: "Best time to call",
      options: [
        {
          value: "day",
          label: "Day"
        },
        {
          value: "evening",
          label: "Evening"
        }
      ],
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
      should_compile: party === "joint_owner",
      eim: has_eim ? {
        field_key: "policy-owner_2_best_time",
        pipeline_association_label: "Policy"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-best_time` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-email`,
      type: "free_text_field",
      label: "Email address (needed to send them the application to sign)",
      validation: "email",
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
        field_key: "policy-owner_2_email",
        pipeline_association_label: "Policy"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-email` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-mailing_address`,
      type: "address_field",
      title: "Mailing address (street number and name, or P.O. box)",
      required: required,
      display_if: {
        [`${draft ? "draft-" : ""}policy-waiver_insured`]: "named_person"
      },
      errors: {
        field_required: "Required"
      },
      should_compile: party === "payor",
      eim: has_eim ? {
        field_key: "policy-waiver_person_mailing_address",
        pipeline_association_label: "Policy"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-mailing_address` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-mailing_address_line`,
      type: "iframe_loader",
      src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
      height: "0px",
      input_mapping: {
        address: `${prefix}-mailing_address`
      },
      meta_data: {
        onRegistered: "inputData = inputData || {}; var a = inputData.address || {}; var num = [a.unit_number, a.building_number].filter(function (x) { return !!x; }).join('-'); var line = [num, a.street_name].filter(function (x) { return !!x; }).join(' '); return line || null;",
        onUpdated: "inputData = inputData || {}; var a = inputData.address || {}; var num = [a.unit_number, a.building_number].filter(function (x) { return !!x; }).join('-'); var line = [num, a.street_name].filter(function (x) { return !!x; }).join(' '); return line || null;"
      },
      display_if: {
        [`${draft ? "draft-" : ""}policy-waiver_insured`]: "named_person"
      },
      should_compile: party === "payor"
    },
    {
      id: `${prefix}-residence_location`,
      type: "free_text_field",
      label: "The physical location of the residence, if the mailing address is a P.O. box, RR# or general delivery",
      display_if: {
        [`${draft ? "draft-" : ""}policy-waiver_insured`]: "named_person"
      },
      max_length: 95,
      should_compile: party === "payor",
      eim: has_eim ? {
        field_key: "policy-waiver_person_residence_location",
        pipeline_association_label: "Policy"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-residence_location` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-best_phone`,
      type: "radio_group",
      title: "Best number to call",
      options: [
        {
          value: "home",
          label: "Home phone"
        },
        {
          value: "cell",
          label: "Cell phone"
        },
        {
          value: "work",
          label: "Work phone"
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
        field_key: "policy-waiver_person_best_phone",
        pipeline_association_label: "Policy"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-best_phone` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-home_phone`,
      type: "phone_field",
      label: "Home phone",
      required_if: {
        [`${prefix}-best_phone`]: "home"
      },
      display_if: {
        [`${draft ? "draft-" : ""}policy-waiver_insured`]: "named_person"
      },
      errors: {
        invalid_phone: "Enter a valid phone number",
        field_required: "Required for the best number to call"
      },
      should_compile: party === "payor",
      eim: has_eim ? {
        field_key: "policy-waiver_person_home_phone",
        pipeline_association_label: "Policy"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-home_phone` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-cell_phone`,
      type: "phone_field",
      label: "Cell phone",
      required_if: {
        [`${prefix}-best_phone`]: "cell"
      },
      display_if: {
        [`${draft ? "draft-" : ""}policy-waiver_insured`]: "named_person"
      },
      errors: {
        invalid_phone: "Enter a valid phone number",
        field_required: "Required for the best number to call"
      },
      should_compile: party === "payor",
      eim: has_eim ? {
        field_key: "policy-waiver_person_cell_phone",
        pipeline_association_label: "Policy"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-cell_phone` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-work_phone`,
      type: "phone_field",
      label: "Work phone",
      required_if: {
        [`${prefix}-best_phone`]: "work"
      },
      display_if: {
        [`${draft ? "draft-" : ""}policy-waiver_insured`]: "named_person"
      },
      errors: {
        invalid_phone: "Enter a valid phone number",
        field_required: "Required for the best number to call"
      },
      should_compile: party === "payor",
      eim: has_eim ? {
        field_key: "policy-waiver_person_work_phone",
        pipeline_association_label: "Policy"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-work_phone` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-best_time`,
      type: "checkbox_group",
      title: "Best time to call",
      options: [
        {
          value: "day",
          label: "Day"
        },
        {
          value: "evening",
          label: "Evening"
        }
      ],
      display_if: {
        [`${draft ? "draft-" : ""}policy-waiver_insured`]: "named_person"
      },
      should_compile: party === "payor",
      eim: has_eim ? {
        field_key: "policy-waiver_person_best_time",
        pipeline_association_label: "Policy"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-best_time` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-address`,
      type: "address_field",
      title: "Home address",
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-address` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-address_line`,
      type: "iframe_loader",
      src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
      height: "0px",
      input_mapping: {
        address: `${prefix}-address`
      },
      meta_data: {
        onRegistered: "inputData = inputData || {}; var a = inputData.address || {}; var num = [a.unit_number, a.building_number].filter(function (x) { return !!x; }).join('-'); var line = [num, a.street_name].filter(function (x) { return !!x; }).join(' '); return line || null;",
        onUpdated: "inputData = inputData || {}; var a = inputData.address || {}; var num = [a.unit_number, a.building_number].filter(function (x) { return !!x; }).join('-'); var line = [num, a.street_name].filter(function (x) { return !!x; }).join(' '); return line || null;"
      },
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
      should_compile: party === "child_policy_owner"
    }
  ].filter(({ should_compile }) => should_compile || should_compile === undefined);

  removeShouldCompile(fields);
  return applyDisplayIf(fields, display_if);
};
