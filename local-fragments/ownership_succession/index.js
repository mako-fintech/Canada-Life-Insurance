/**
 * Survivorship and the contingent or successor owner.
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
      id: `${draft ? "draft-" : ""}policy-owner_survivorship_option`,
      type: "radio_group",
      title: "3.3 If there will be two owners, who would you like to own the policy if one of the owners dies and an insured person is still alive?",
      options: [
        {
          value: "as_indicated",
          label: "As indicated below"
        },
        {
          value: "contingent_owner",
          label: "You’d like a contingent owner to own the policy, skip to 3.4"
        }
      ],
      required: required,
      display_if: {
        $and: [
          {
            [`${draft ? "draft-" : ""}policy-owner_kind`]: "person"
          },
          {
            [`${draft ? "draft-" : ""}policy-joint_owner`]: "yes"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      eim: hasEim("owner_survivorship_option", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-owner_survivorship_option` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-survivorship_non_quebec`,
      type: "radio_group",
      title: "For policies where Quebec law does not apply. Check one:",
      options: [
        {
          value: "to_surviving_owner",
          label: "You would like the deceased owner’s interest in the policy to pass immediately to the owner who is still alive (meaning ‘joint tenancy’ ownership, with ‘right of survivorship’ between the owners). This will be the default if you don’t check a box."
        },
        {
          value: "to_estate",
          label: "You would like the deceased owner’s interest in the policy to pass immediately to the estate of the owner who died (meaning ‘tenants in common’ ownership, with no ‘right of survivorship’ between the owners)."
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
            [`${draft ? "draft-" : ""}policy-owner_survivorship_option`]: "as_indicated"
          }
        ]
      },
      eim: hasEim("survivorship_non_quebec", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-survivorship_non_quebec` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-survivorship_quebec`,
      type: "radio_group",
      title: "For policies where Quebec law does apply. Check one:",
      options: [
        {
          value: "to_estate",
          label: "You would like the ownership interest in the policy to pass immediately to the estate of the owner who died. This will be the default if you don’t check a box."
        },
        {
          value: "to_surviving_owner",
          label: "You would like the deceased owner’s interest in the policy to pass immediately to the owner who is still alive (this means that each owner names the other as their ‘subrogated owner’)."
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
            [`${draft ? "draft-" : ""}policy-owner_survivorship_option`]: "as_indicated"
          }
        ]
      },
      eim: hasEim("survivorship_quebec", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-survivorship_quebec` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-contingent_owner`,
      type: "radio_group",
      title: "3.4 Do you want to name a contingent owner (in Quebec, subrogated owner)?",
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
        [`${draft ? "draft-" : ""}policy-owner_kind`]: "person"
      },
      eim: hasEim("contingent_owner", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-contingent_owner` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-contingent_owner_name`,
      type: "name_field",
      title: "Contingent owner",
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
            [`${draft ? "draft-" : ""}policy-contingent_owner`]: "yes"
          }
        ]
      },
      errors: {
        first_name_required: "Required",
        last_name_required: "Required",
        field_required: "Required"
      },
      eim: hasEim("contingent_owner_name", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-contingent_owner_name` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-contingent_owner_middle_name`,
      type: "free_text_field",
      label: "Middle name",
      display_if: {
        $and: [
          {
            [`${draft ? "draft-" : ""}policy-owner_kind`]: "person"
          },
          {
            [`${draft ? "draft-" : ""}policy-contingent_owner`]: "yes"
          }
        ]
      },
      max_length: 50,
      eim: hasEim("contingent_owner_middle_name", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-contingent_owner_middle_name` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-contingent_owner_age`,
      type: "number_field",
      label: "Age",
      min: 0,
      max: 130,
      required: required,
      display_if: {
        $and: [
          {
            [`${draft ? "draft-" : ""}policy-owner_kind`]: "person"
          },
          {
            [`${draft ? "draft-" : ""}policy-contingent_owner`]: "yes"
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid number",
        field_required: "Required"
      },
      eim: hasEim("contingent_owner_age", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-contingent_owner_age` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-contingent_owner_relationship`,
      type: "free_text_field",
      label: "Relationship to the first insured person",
      required: required,
      display_if: {
        $and: [
          {
            [`${draft ? "draft-" : ""}policy-owner_kind`]: "person"
          },
          {
            [`${draft ? "draft-" : ""}policy-contingent_owner`]: "yes"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 45,
      eim: hasEim("contingent_owner_relationship", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-contingent_owner_relationship` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-contingent_owner_email`,
      type: "free_text_field",
      label: "Email address (optional)",
      validation: "email",
      display_if: {
        $and: [
          {
            [`${draft ? "draft-" : ""}policy-owner_kind`]: "person"
          },
          {
            [`${draft ? "draft-" : ""}policy-contingent_owner`]: "yes"
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid value"
      },
      eim: hasEim("contingent_owner_email", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-contingent_owner_email` }] : undefined,
      editable: is_client ? true : undefined
    }
  ].filter(({ should_compile }) => should_compile || should_compile === undefined);

  removeShouldCompile(fields);
  return applyDisplayIf(fields, display_if);
};
