/**
 * An entity owner and the person authorized to sign for it.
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
      id: `${draft ? "draft-" : ""}entity-type`,
      type: "radio_group",
      title: "What kind of entity will own this policy?",
      options: [
        {
          value: "corporation",
          label: "Corporation"
        },
        {
          value: "partnership",
          label: "Partnership"
        },
        {
          value: "trust",
          label: "Trust"
        },
        {
          value: "association",
          label: "Association"
        },
        {
          value: "not_for_profit",
          label: "Not for profit"
        },
        {
          value: "registered_charity",
          label: "Registered charity"
        },
        {
          value: "other",
          label: "Other:"
        }
      ],
      required: required,
      display_if: {
        [`${draft ? "draft-" : ""}policy-owner_kind`]: "entity"
      },
      errors: {
        field_required: "Required"
      },
      eim: hasEim("entity_owner_type", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-entity-type` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}entity-type_other`,
      type: "free_text_field",
      label: "Other kind of entity",
      required: required,
      display_if: {
        $and: [
          {
            [`${draft ? "draft-" : ""}policy-owner_kind`]: "entity"
          },
          {
            [`${draft ? "draft-" : ""}entity-type`]: "other"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 81,
      eim: hasEim("entity_owner_type_other", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-entity-type_other` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}entity-legal_name`,
      type: "free_text_field",
      label: "Full legal name",
      required: required,
      display_if: {
        [`${draft ? "draft-" : ""}policy-owner_kind`]: "entity"
      },
      errors: {
        field_required: "Required"
      },
      max_length: 78,
      eim: hasEim("entity_owner_legal_name", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-entity-legal_name` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}entity-registration_number`,
      type: "free_text_field",
      label: "Incorporation or registration number",
      display_if: {
        [`${draft ? "draft-" : ""}policy-owner_kind`]: "entity"
      },
      max_length: 45,
      eim: hasEim("entity_owner_registration_number", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-entity-registration_number` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}entity-jurisdiction`,
      type: "free_text_field",
      label: "Jurisdiction of incorporation or registration",
      required: required,
      display_if: {
        [`${draft ? "draft-" : ""}policy-owner_kind`]: "entity"
      },
      errors: {
        field_required: "Required"
      },
      max_length: 53,
      eim: hasEim("entity_owner_jurisdiction", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-entity-jurisdiction` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}entity-business_number`,
      type: "free_text_field",
      label: "Federal business number",
      display_if: {
        [`${draft ? "draft-" : ""}policy-owner_kind`]: "entity"
      },
      max_length: 53,
      eim: hasEim("entity_owner_business_number", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-entity-business_number` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}entity-charity_number`,
      type: "free_text_field",
      label: "Registered charity number",
      display_if: {
        [`${draft ? "draft-" : ""}policy-owner_kind`]: "entity"
      },
      max_length: 53,
      eim: hasEim("entity_owner_charity_number", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-entity-charity_number` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}entity-neq_or_ein`,
      type: "free_text_field",
      label: "Quebec enterprise number (NEQ) or Employer ID number",
      display_if: {
        [`${draft ? "draft-" : ""}policy-owner_kind`]: "entity"
      },
      max_length: 53,
      eim: hasEim("entity_owner_neq_or_ein", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-entity-neq_or_ein` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}entity-mailing_address`,
      type: "address_field",
      title: "Mailing address (street number and name, or P.O. box)",
      required: required,
      display_if: {
        [`${draft ? "draft-" : ""}policy-owner_kind`]: "entity"
      },
      errors: {
        field_required: "Required"
      },
      eim: hasEim("entity_owner_mailing_address", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-entity-mailing_address` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}entity-mailing_address_line`,
      type: "iframe_loader",
      src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
      height: "0px",
      input_mapping: {
        address: `${draft ? "draft-" : ""}entity-mailing_address`
      },
      meta_data: {
        onRegistered: "inputData = inputData || {}; var a = inputData.address || {}; var num = [a.unit_number, a.building_number].filter(function (x) { return !!x; }).join('-'); var line = [num, a.street_name].filter(function (x) { return !!x; }).join(' '); return line || null;",
        onUpdated: "inputData = inputData || {}; var a = inputData.address || {}; var num = [a.unit_number, a.building_number].filter(function (x) { return !!x; }).join('-'); var line = [num, a.street_name].filter(function (x) { return !!x; }).join(' '); return line || null;"
      },
      display_if: {
        [`${draft ? "draft-" : ""}policy-owner_kind`]: "entity"
      }
    },
    {
      id: `${draft ? "draft-" : ""}entity-physical_location`,
      type: "free_text_field",
      label: "The physical location of your entity, if your mailing address is a P.O. box, RR# or general delivery",
      display_if: {
        [`${draft ? "draft-" : ""}policy-owner_kind`]: "entity"
      },
      max_length: 78,
      eim: hasEim("entity_owner_physical_location", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-entity-physical_location` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}owner-signer_heading`,
      type: "form_paragraph",
      value: "Person authorized to sign for the entity (they receive the application to sign)",
      style: "background: #D5E8F9; padding: 8px; border-radius: 4px; border-left: 3px solid #2D8DE2; margin-bottom: 12px; display: inline-block; font-weight: bold; font-size: 14px;",
      display_if: {
        [`${draft ? "draft-" : ""}policy-owner_kind`]: "entity"
      }
    },
    {
      id: `${draft ? "draft-" : ""}owner-signer_name`,
      type: "name_field",
      title: "Name",
      label: {
        first_name: "First name",
        last_name: "Last name"
      },
      required: required,
      display_if: {
        [`${draft ? "draft-" : ""}policy-owner_kind`]: "entity"
      },
      errors: {
        first_name_required: "Required",
        last_name_required: "Required",
        field_required: "Required"
      },
      eim: hasEim("entity_signer_name", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-owner-signer_name` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}owner-signer_title`,
      type: "free_text_field",
      label: "Title",
      required: required,
      display_if: {
        [`${draft ? "draft-" : ""}policy-owner_kind`]: "entity"
      },
      errors: {
        field_required: "Required"
      },
      eim: hasEim("entity_signer_title", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-owner-signer_title` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}owner-signer_line`,
      type: "iframe_loader",
      src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
      height: "0px",
      input_mapping: {
        name: `${draft ? "draft-" : ""}owner-signer_name`,
        title: `${draft ? "draft-" : ""}owner-signer_title`
      },
      meta_data: {
        onRegistered: "inputData = inputData || {}; var n = inputData.name || {}; var who = [n.first_name, n.last_name].filter(function (x) { return !!x; }).join(' '); var out = [who, inputData.title].filter(function (x) { return !!x; }).join(', '); return out || null;",
        onUpdated: "inputData = inputData || {}; var n = inputData.name || {}; var who = [n.first_name, n.last_name].filter(function (x) { return !!x; }).join(' '); var out = [who, inputData.title].filter(function (x) { return !!x; }).join(', '); return out || null;"
      },
      display_if: {
        [`${draft ? "draft-" : ""}policy-owner_kind`]: "entity"
      }
    },
    {
      id: `${draft ? "draft-" : ""}entity-registration_level`,
      type: "radio_group",
      title: "i) Incorporation number: jurisdiction of issue",
      options: [
        {
          value: "federal",
          label: "Federal"
        },
        {
          value: "provincial",
          label: "Province or territory"
        }
      ],
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-owner_kind`]: "entity"
              },
              {
                "context.policy-plan_type": "universal_life"
              }
            ]
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-entity-registration_level` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}entity-registration_province`,
      type: "dropdown",
      label: "Province or territory of incorporation",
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
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-owner_kind`]: "entity"
              },
              {
                "context.policy-plan_type": "universal_life"
              }
            ]
          },
          {
            [`${draft ? "draft-" : ""}entity-registration_level`]: "provincial"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-entity-registration_province` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}entity-other_registration`,
      type: "free_text_field",
      label: "ii) Other registration number, for an entity that isn’t a corporation",
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-owner_kind`]: "entity"
              },
              {
                "context.policy-plan_type": "universal_life"
              }
            ]
          }
        ]
      },
      max_length: 45,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-entity-other_registration` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}entity-other_registration_type`,
      type: "free_text_field",
      label: "Type of number",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-owner_kind`]: "entity"
              },
              {
                "context.policy-plan_type": "universal_life"
              }
            ]
          },
          {
            [`${draft ? "draft-" : ""}entity-other_registration`]: {
              $truthy: true
            }
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 45,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-entity-other_registration_type` }] : undefined,
      editable: is_client ? true : undefined
    }
  ].filter(({ should_compile }) => should_compile || should_compile === undefined);

  removeShouldCompile(fields);
  return applyDisplayIf(fields, display_if);
};
