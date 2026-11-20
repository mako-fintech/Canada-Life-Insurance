/**
 * Third party determination and identification.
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
      id: `${draft ? "draft-" : ""}policy-third_party`,
      type: "radio_group",
      title: "10.6 Will any other person or entity (other than the owner) pay for this policy, or have the use of or have access to the policy values while it’s in effect; or are they directing the owner to apply for this policy?",
      options: [
        {
          value: "yes",
          label: "Yes"
        },
        {
          value: "no",
          label: "No, skip to 10.11"
        }
      ],
      required: required,
      errors: {
        field_required: "Required"
      },
      display_if: {
        $or: [
          {
            "context.policy-plan_type": {
              $in: [
                "universal_life",
                "my_par_gift"
              ]
            }
          },
          {
            "context.application_form": {
              $ne: "17-8908"
            }
          }
        ]
      },
      eim: hasEim("third_party", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-third_party` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}third_party-role`,
      type: "radio_group",
      title: "10.7 What is the role of the third party? Check one:",
      options: [
        {
          value: "power_of_attorney",
          label: "Acting under power of attorney or mandate"
        },
        {
          value: "collateral_assignee",
          label: "Collateral assignee (in Quebec, hypothecary creditor)"
        },
        {
          value: "charitable_donor",
          label: "Charitable donor"
        },
        {
          value: "payor",
          label: "Payor"
        },
        {
          value: "other",
          label: "Other, please specify:"
        }
      ],
      required: required,
      display_if: {
        $and: [
          {
            [`${draft ? "draft-" : ""}policy-third_party`]: "yes"
          },
          {
            $or: [
              {
                "context.policy-plan_type": {
                  $in: [
                    "universal_life",
                    "my_par_gift"
                  ]
                }
              },
              {
                "context.application_form": {
                  $ne: "17-8908"
                }
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      eim: hasEim("third_party_role", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-third_party-role` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}third_party-role_other`,
      type: "free_text_field",
      label: "Other role (specify)",
      required: required,
      display_if: {
        $and: [
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-third_party`]: "yes"
              },
              {
                [`${draft ? "draft-" : ""}third_party-role`]: "other"
              }
            ]
          },
          {
            $or: [
              {
                "context.policy-plan_type": {
                  $in: [
                    "universal_life",
                    "my_par_gift"
                  ]
                }
              },
              {
                "context.application_form": {
                  $ne: "17-8908"
                }
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 76,
      eim: hasEim("third_party_role_other", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-third_party-role_other` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}third_party-kind`,
      type: "radio_group",
      title: "Is the third party a person or an entity?",
      options: [
        {
          value: "person",
          label: "A person (10.8)"
        },
        {
          value: "entity",
          label: "An entity (10.10)"
        }
      ],
      required: required,
      display_if: {
        $and: [
          {
            [`${draft ? "draft-" : ""}policy-third_party`]: "yes"
          },
          {
            $or: [
              {
                "context.policy-plan_type": {
                  $in: [
                    "universal_life",
                    "my_par_gift"
                  ]
                }
              },
              {
                "context.application_form": {
                  $ne: "17-8908"
                }
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      eim: hasEim("third_party_kind", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-third_party-kind` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}third_party-name`,
      type: "name_field",
      title: "Name of third party",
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
                [`${draft ? "draft-" : ""}policy-third_party`]: "yes"
              },
              {
                [`${draft ? "draft-" : ""}third_party-kind`]: "person"
              }
            ]
          },
          {
            $or: [
              {
                "context.policy-plan_type": {
                  $in: [
                    "universal_life",
                    "my_par_gift"
                  ]
                }
              },
              {
                "context.application_form": {
                  $ne: "17-8908"
                }
              }
            ]
          }
        ]
      },
      errors: {
        first_name_required: "Required",
        last_name_required: "Required",
        field_required: "Required"
      },
      eim: hasEim("third_party_name", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-third_party-name` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}third_party-middle_name`,
      type: "free_text_field",
      label: "Middle name",
      display_if: {
        $and: [
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-third_party`]: "yes"
              },
              {
                [`${draft ? "draft-" : ""}third_party-kind`]: "person"
              }
            ]
          },
          {
            $or: [
              {
                "context.policy-plan_type": {
                  $in: [
                    "universal_life",
                    "my_par_gift"
                  ]
                }
              },
              {
                "context.application_form": {
                  $ne: "17-8908"
                }
              }
            ]
          }
        ]
      },
      max_length: 29,
      eim: hasEim("third_party_middle_name", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-third_party-middle_name` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}third_party-birthdate`,
      type: "date_field",
      label: "Date of birth",
      required: required,
      display_if: {
        $and: [
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-third_party`]: "yes"
              },
              {
                [`${draft ? "draft-" : ""}third_party-kind`]: "person"
              }
            ]
          },
          {
            $or: [
              {
                "context.policy-plan_type": {
                  $in: [
                    "universal_life",
                    "my_par_gift"
                  ]
                }
              },
              {
                "context.application_form": {
                  $ne: "17-8908"
                }
              }
            ]
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid date",
        field_required: "Required"
      },
      eim: hasEim("third_party_birthdate", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-third_party-birthdate` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}third_party-occupation`,
      type: "free_text_field",
      label: "Occupation (or, if not working, most recent occupation)",
      required: required,
      display_if: {
        $and: [
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-third_party`]: "yes"
              },
              {
                [`${draft ? "draft-" : ""}third_party-kind`]: "person"
              }
            ]
          },
          {
            $or: [
              {
                "context.policy-plan_type": {
                  $in: [
                    "universal_life",
                    "my_par_gift"
                  ]
                }
              },
              {
                "context.application_form": {
                  $ne: "17-8908"
                }
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 96,
      eim: hasEim("third_party_occupation", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-third_party-occupation` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}third_party-employer`,
      type: "free_text_field",
      label: "Name of employer (or previous employer)",
      required: required,
      display_if: {
        $and: [
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-third_party`]: "yes"
              },
              {
                [`${draft ? "draft-" : ""}third_party-kind`]: "person"
              }
            ]
          },
          {
            $or: [
              {
                "context.policy-plan_type": {
                  $in: [
                    "universal_life",
                    "my_par_gift"
                  ]
                }
              },
              {
                "context.application_form": {
                  $ne: "17-8908"
                }
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 95,
      eim: hasEim("third_party_employer", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-third_party-employer` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}third_party-funds`,
      type: "free_text_field",
      label: "Sources of funds (if paying for the policy)",
      display_if: {
        $and: [
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-third_party`]: "yes"
              },
              {
                [`${draft ? "draft-" : ""}third_party-kind`]: "person"
              }
            ]
          },
          {
            $or: [
              {
                "context.policy-plan_type": {
                  $in: [
                    "universal_life",
                    "my_par_gift"
                  ]
                }
              },
              {
                "context.application_form": {
                  $ne: "17-8908"
                }
              }
            ]
          }
        ]
      },
      max_length: 95,
      eim: hasEim("third_party_funds", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-third_party-funds` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}third_party-entity_name`,
      type: "free_text_field",
      label: "Name of entity",
      required: required,
      display_if: {
        $and: [
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-third_party`]: "yes"
              },
              {
                [`${draft ? "draft-" : ""}third_party-kind`]: "entity"
              }
            ]
          },
          {
            $or: [
              {
                "context.policy-plan_type": {
                  $in: [
                    "universal_life",
                    "my_par_gift"
                  ]
                }
              },
              {
                "context.application_form": {
                  $ne: "17-8908"
                }
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 77,
      eim: hasEim("third_party_entity_name", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-third_party-entity_name` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}third_party-business`,
      type: "free_text_field",
      label: "What is the entity’s detailed nature of business?",
      required: required,
      display_if: {
        $and: [
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-third_party`]: "yes"
              },
              {
                [`${draft ? "draft-" : ""}third_party-kind`]: "entity"
              }
            ]
          },
          {
            $or: [
              {
                "context.policy-plan_type": {
                  $in: [
                    "universal_life",
                    "my_par_gift"
                  ]
                }
              },
              {
                "context.application_form": {
                  $ne: "17-8908"
                }
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 95,
      eim: hasEim("third_party_business", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-third_party-business` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}third_party-jurisdiction`,
      type: "free_text_field",
      label: "Jurisdiction of registration or incorporation (province or state, and country)",
      required: required,
      display_if: {
        $and: [
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-third_party`]: "yes"
              },
              {
                [`${draft ? "draft-" : ""}third_party-kind`]: "entity"
              }
            ]
          },
          {
            $or: [
              {
                "context.policy-plan_type": {
                  $in: [
                    "universal_life",
                    "my_par_gift"
                  ]
                }
              },
              {
                "context.application_form": {
                  $ne: "17-8908"
                }
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 42,
      eim: hasEim("third_party_jurisdiction", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-third_party-jurisdiction` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}third_party-registration_number`,
      type: "free_text_field",
      label: "Registration or incorporation number",
      required: required,
      display_if: {
        $and: [
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-third_party`]: "yes"
              },
              {
                [`${draft ? "draft-" : ""}third_party-kind`]: "entity"
              }
            ]
          },
          {
            $or: [
              {
                "context.policy-plan_type": {
                  $in: [
                    "universal_life",
                    "my_par_gift"
                  ]
                }
              },
              {
                "context.application_form": {
                  $ne: "17-8908"
                }
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 42,
      eim: hasEim("third_party_registration_number", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-third_party-registration_number` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}third_party-relationship`,
      type: "free_text_field",
      label: "Relationship to owners",
      required: required,
      display_if: {
        $and: [
          {
            [`${draft ? "draft-" : ""}policy-third_party`]: "yes"
          },
          {
            $or: [
              {
                "context.policy-plan_type": {
                  $in: [
                    "universal_life",
                    "my_par_gift"
                  ]
                }
              },
              {
                "context.application_form": {
                  $ne: "17-8908"
                }
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 49,
      eim: hasEim("third_party_relationship", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-third_party-relationship` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}third_party-address`,
      type: "address_field",
      title: "Physical address (street number and name)",
      required: required,
      display_if: {
        $and: [
          {
            [`${draft ? "draft-" : ""}policy-third_party`]: "yes"
          },
          {
            $or: [
              {
                "context.policy-plan_type": {
                  $in: [
                    "universal_life",
                    "my_par_gift"
                  ]
                }
              },
              {
                "context.application_form": {
                  $ne: "17-8908"
                }
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      eim: hasEim("third_party_address", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-third_party-address` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}third_party-address_line`,
      type: "iframe_loader",
      src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
      height: "0px",
      input_mapping: {
        address: `${draft ? "draft-" : ""}third_party-address`
      },
      meta_data: {
        onRegistered: "inputData = inputData || {}; var a = inputData.address || {}; var num = [a.unit_number, a.building_number].filter(function (x) { return !!x; }).join('-'); var line = [num, a.street_name].filter(function (x) { return !!x; }).join(' '); return line || null;",
        onUpdated: "inputData = inputData || {}; var a = inputData.address || {}; var num = [a.unit_number, a.building_number].filter(function (x) { return !!x; }).join('-'); var line = [num, a.street_name].filter(function (x) { return !!x; }).join(' '); return line || null;"
      },
      display_if: {
        $and: [
          {
            [`${draft ? "draft-" : ""}policy-third_party`]: "yes"
          },
          {
            $or: [
              {
                "context.policy-plan_type": {
                  $in: [
                    "universal_life",
                    "my_par_gift"
                  ]
                }
              },
              {
                "context.application_form": {
                  $ne: "17-8908"
                }
              }
            ]
          }
        ]
      }
    },
    {
      id: `${draft ? "draft-" : ""}third_party-phone`,
      type: "phone_field",
      label: "Phone number",
      required: required,
      display_if: {
        $and: [
          {
            [`${draft ? "draft-" : ""}policy-third_party`]: "yes"
          },
          {
            $or: [
              {
                "context.policy-plan_type": {
                  $in: [
                    "universal_life",
                    "my_par_gift"
                  ]
                }
              },
              {
                "context.application_form": {
                  $ne: "17-8908"
                }
              }
            ]
          }
        ]
      },
      errors: {
        invalid_phone: "Enter a valid phone number",
        field_required: "Required"
      },
      eim: hasEim("third_party_phone", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-third_party-phone` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-poa_heading`,
      type: "form_paragraph",
      value: "10.9 Someone is signing this application on behalf of an owner (for example, power of attorney). Their identity must be verified in person using government-issued photo ID that is authentic, valid and current.",
      display_if: {
        $and: [
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-third_party`]: "yes"
              },
              {
                [`${draft ? "draft-" : ""}third_party-role`]: "power_of_attorney"
              }
            ]
          },
          {
            $or: [
              {
                "context.policy-plan_type": {
                  $in: [
                    "universal_life",
                    "my_par_gift"
                  ]
                }
              },
              {
                "context.application_form": {
                  $ne: "17-8908"
                }
              }
            ]
          }
        ]
      }
    },
    {
      id: `${draft ? "draft-" : ""}policy-poa_id_type`,
      type: "free_text_field",
      label: "Type of photo ID document shown",
      required: required,
      display_if: {
        $and: [
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-third_party`]: "yes"
              },
              {
                [`${draft ? "draft-" : ""}third_party-role`]: "power_of_attorney"
              }
            ]
          },
          {
            $or: [
              {
                "context.policy-plan_type": {
                  $in: [
                    "universal_life",
                    "my_par_gift"
                  ]
                }
              },
              {
                "context.application_form": {
                  $ne: "17-8908"
                }
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 60,
      eim: hasEim("poa_id_type", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-poa_id_type` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-poa_id_number`,
      type: "free_text_field",
      label: "Document number",
      required: required,
      display_if: {
        $and: [
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-third_party`]: "yes"
              },
              {
                [`${draft ? "draft-" : ""}third_party-role`]: "power_of_attorney"
              }
            ]
          },
          {
            $or: [
              {
                "context.policy-plan_type": {
                  $in: [
                    "universal_life",
                    "my_par_gift"
                  ]
                }
              },
              {
                "context.application_form": {
                  $ne: "17-8908"
                }
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 26,
      eim: hasEim("poa_id_number", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-poa_id_number` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-poa_id_jurisdiction`,
      type: "free_text_field",
      label: "Jurisdiction of issue",
      required: required,
      display_if: {
        $and: [
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-third_party`]: "yes"
              },
              {
                [`${draft ? "draft-" : ""}third_party-role`]: "power_of_attorney"
              }
            ]
          },
          {
            $or: [
              {
                "context.policy-plan_type": {
                  $in: [
                    "universal_life",
                    "my_par_gift"
                  ]
                }
              },
              {
                "context.application_form": {
                  $ne: "17-8908"
                }
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 26,
      eim: hasEim("poa_id_jurisdiction", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-poa_id_jurisdiction` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-poa_id_issue_date`,
      type: "date_field",
      label: "Issue date",
      required: required,
      display_if: {
        $and: [
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-third_party`]: "yes"
              },
              {
                [`${draft ? "draft-" : ""}third_party-role`]: "power_of_attorney"
              }
            ]
          },
          {
            $or: [
              {
                "context.policy-plan_type": {
                  $in: [
                    "universal_life",
                    "my_par_gift"
                  ]
                }
              },
              {
                "context.application_form": {
                  $ne: "17-8908"
                }
              }
            ]
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid date",
        field_required: "Required"
      },
      eim: hasEim("poa_id_issue_date", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-poa_id_issue_date` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-poa_id_expiry_date`,
      type: "date_field",
      label: "Expiry date",
      required: required,
      display_if: {
        $and: [
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-third_party`]: "yes"
              },
              {
                [`${draft ? "draft-" : ""}third_party-role`]: "power_of_attorney"
              }
            ]
          },
          {
            $or: [
              {
                "context.policy-plan_type": {
                  $in: [
                    "universal_life",
                    "my_par_gift"
                  ]
                }
              },
              {
                "context.application_form": {
                  $ne: "17-8908"
                }
              }
            ]
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid date",
        field_required: "Required"
      },
      eim: hasEim("poa_id_expiry_date", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-poa_id_expiry_date` }] : undefined,
      editable: is_client ? true : undefined
    }
  ].filter(({ should_compile }) => should_compile || should_compile === undefined);

  removeShouldCompile(fields);
  return applyDisplayIf(fields, display_if);
};
