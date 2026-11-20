/**
 * Replacing existing insurance and transferring funds.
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
      id: `${draft ? "draft-" : ""}policy-replacement_heading`,
      type: "form_paragraph",
      value: "13. Replacing and/or transferring. Complete this section if a Canada Life, London Life or Great-West Life policy is being replaced (in whole or in part), or if funds are being transferred from one."
    },
    {
      id: `${draft ? "draft-" : ""}policy-replacing`,
      type: "radio_group",
      title: "Is a Canada Life, London Life or Great-West Life policy being replaced (in whole or in part), or are funds being transferred from one?",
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
      eim: hasEim("replacing", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-replacing` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-existing_policies`,
      type: "multi_sub_form",
      title: "13.1 What do you want to do with the existing Canada Life, London Life or Great-West Life life insurance policies?",
      max: 2,
      button_text: "Add an existing policy",
      remove_text: "Remove",
      fields: [
        {
          id: "insured_name",
          type: "name_field",
          title: "Name of insured person",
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
          id: "policy_number",
          type: "free_text_field",
          label: "Policy number",
          required: required,
          errors: {
            field_required: "Required"
          },
          max_length: 26
        },
        {
          id: "owner_kind",
          type: "radio_group",
          title: "Is the owner of the existing policy a person or an entity?",
          options: [
            {
              value: "person",
              label: "A person"
            },
            {
              value: "entity",
              label: "An entity"
            }
          ],
          required: required,
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "owner_name",
          type: "name_field",
          title: "Name of owner",
          label: {
            first_name: "First name",
            last_name: "Last name"
          },
          required: required,
          display_if: {
            [`${draft ? "draft-" : ""}policy-existing_policies.$.owner_kind`]: "person"
          },
          errors: {
            first_name_required: "Required",
            last_name_required: "Required",
            field_required: "Required"
          }
        },
        {
          id: "owner_entity",
          type: "free_text_field",
          label: "Registered or incorporated name of the owner",
          required: required,
          display_if: {
            [`${draft ? "draft-" : ""}policy-existing_policies.$.owner_kind`]: "entity"
          },
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "replace",
          type: "radio_group",
          title: "Surrender and replace",
          options: [
            {
              value: "entire_policy",
              label: "Replace entire policy"
            },
            {
              value: "term_rider_only",
              label: "Replace term benefit/rider only"
            }
          ],
          required: required,
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "entire_proceeds",
          type: "radio_group",
          title: "Entire policy: select one",
          options: [
            {
              value: "transfer",
              label: "Transfer surrender proceeds to the new policy (default)"
            },
            {
              value: "send_to_owner",
              label: "Send surrender proceeds to the policy owner"
            }
          ],
          display_if: {
            [`${draft ? "draft-" : ""}policy-existing_policies.$.replace`]: "entire_policy"
          }
        },
        {
          id: "rider_proceeds",
          type: "radio_group",
          title: "Term benefit/rider only: select one",
          options: [
            {
              value: "transfer",
              label: "Transfer surrender proceeds to the new policy (default)"
            },
            {
              value: "send_to_owner",
              label: "Send surrender proceeds to the policy owner"
            }
          ],
          display_if: {
            [`${draft ? "draft-" : ""}policy-existing_policies.$.replace`]: "term_rider_only"
          }
        },
        {
          id: "transfer_value",
          type: "radio_group",
          title: "Transfer value from an existing in-force policy",
          options: [
            {
              value: "paid_up_additions",
              label: "Paid-up additional coverage ($)"
            },
            {
              value: "accumulated_dividends",
              label: "Accumulated dividends ($)"
            }
          ]
        },
        {
          id: "paid_up_amount",
          type: "currency_field",
          label: "Paid-up additional coverage",
          currency: "CAD",
          required: required,
          display_if: {
            [`${draft ? "draft-" : ""}policy-existing_policies.$.transfer_value`]: "paid_up_additions"
          },
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "dividends_amount",
          type: "currency_field",
          label: "Accumulated dividends",
          currency: "CAD",
          required: required,
          display_if: {
            [`${draft ? "draft-" : ""}policy-existing_policies.$.transfer_value`]: "accumulated_dividends"
          },
          errors: {
            field_required: "Required"
          }
        }
      ],
      required: required,
      display_if: {
        [`${draft ? "draft-" : ""}policy-replacing`]: "yes"
      },
      errors: {
        field_required: "Required",
        generic_error: "Check the rows above"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-existing_policies` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-existing_policies_print_ifl`,
      type: "iframe_loader",
      src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
      height: "0px",
      input_mapping: {
        rows: `${draft ? "draft-" : ""}policy-existing_policies`
      },
      meta_data: {
        onRegistered: "inputData = inputData || {}; function nm(n) { n = n || {}; return [n.first_name, n.last_name].filter(function (x) { return !!x; }).join(' '); } var r = Array.isArray(inputData.rows) ? inputData.rows : []; var out = {}; [0, 1].forEach(function (i) { var x = r[i] || {}; out['insured_' + (i + 1)] = nm(x.insured_name); out['owner_' + (i + 1)] = x.owner_kind === 'entity' ? (x.owner_entity || '') : nm(x.owner_name); }); return out;",
        onUpdated: "inputData = inputData || {}; function nm(n) { n = n || {}; return [n.first_name, n.last_name].filter(function (x) { return !!x; }).join(' '); } var r = Array.isArray(inputData.rows) ? inputData.rows : []; var out = {}; [0, 1].forEach(function (i) { var x = r[i] || {}; out['insured_' + (i + 1)] = nm(x.insured_name); out['owner_' + (i + 1)] = x.owner_kind === 'entity' ? (x.owner_entity || '') : nm(x.owner_name); }); return out;"
      },
      display_if: {
        [`${draft ? "draft-" : ""}policy-replacing`]: "yes"
      }
    },
    {
      id: `${draft ? "draft-" : ""}policy-replacement_irrevocable`,
      type: "radio_group",
      title: "Does an existing policy have an irrevocable beneficiary (they must also sign the authorization)?",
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
        [`${draft ? "draft-" : ""}policy-replacing`]: "yes"
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-replacement_irrevocable` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-irrevocable_beneficiary_name`,
      type: "name_field",
      title: "Name of irrevocable beneficiary",
      label: {
        first_name: "First name",
        last_name: "Last name"
      },
      required: required,
      display_if: {
        $and: [
          {
            [`${draft ? "draft-" : ""}policy-replacing`]: "yes"
          },
          {
            [`${draft ? "draft-" : ""}policy-replacement_irrevocable`]: "yes"
          }
        ]
      },
      errors: {
        first_name_required: "Required",
        last_name_required: "Required",
        field_required: "Required"
      },
      eim: hasEim("irrevocable_beneficiary_name", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-irrevocable_beneficiary_name` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}irrevocable_beneficiary-email`,
      type: "free_text_field",
      label: "Irrevocable beneficiary’s email address",
      validation: "email",
      required: required,
      display_if: {
        $and: [
          {
            [`${draft ? "draft-" : ""}policy-replacing`]: "yes"
          },
          {
            [`${draft ? "draft-" : ""}policy-replacement_irrevocable`]: "yes"
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid value",
        field_required: "Required"
      },
      eim: hasEim("irrevocable_beneficiary_email", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-irrevocable_beneficiary-email` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-replacement_assigned`,
      type: "radio_group",
      title: "Is an existing policy assigned as collateral (in Quebec, hypothecated)? The collateral assignee must also sign.",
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
        [`${draft ? "draft-" : ""}policy-replacing`]: "yes"
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-replacement_assigned` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-collateral_assignee_name`,
      type: "name_field",
      title: "Name of collateral assignee, or in Quebec, the hypothecary creditor (for a lender, the person authorized to sign)",
      label: {
        first_name: "First name",
        last_name: "Last name"
      },
      required: required,
      display_if: {
        $and: [
          {
            [`${draft ? "draft-" : ""}policy-replacing`]: "yes"
          },
          {
            [`${draft ? "draft-" : ""}policy-replacement_assigned`]: "yes"
          }
        ]
      },
      errors: {
        first_name_required: "Required",
        last_name_required: "Required",
        field_required: "Required"
      },
      eim: hasEim("collateral_assignee_name", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-collateral_assignee_name` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-collateral_assignee_title`,
      type: "free_text_field",
      label: "Their title (for a lender)",
      display_if: {
        $and: [
          {
            [`${draft ? "draft-" : ""}policy-replacing`]: "yes"
          },
          {
            [`${draft ? "draft-" : ""}policy-replacement_assigned`]: "yes"
          }
        ]
      },
      eim: hasEim("collateral_assignee_title", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-collateral_assignee_title` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}collateral_assignee-email`,
      type: "free_text_field",
      label: "Collateral assignee’s email address",
      validation: "email",
      required: required,
      display_if: {
        $and: [
          {
            [`${draft ? "draft-" : ""}policy-replacing`]: "yes"
          },
          {
            [`${draft ? "draft-" : ""}policy-replacement_assigned`]: "yes"
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid value",
        field_required: "Required"
      },
      eim: hasEim("collateral_assignee_email", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-collateral_assignee-email` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-collateral_assignee_line`,
      type: "iframe_loader",
      src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
      height: "0px",
      input_mapping: {
        name: `${draft ? "draft-" : ""}policy-collateral_assignee_name`,
        title: `${draft ? "draft-" : ""}policy-collateral_assignee_title`
      },
      meta_data: {
        onRegistered: "inputData = inputData || {}; var n = inputData.name || {}; var who = [n.first_name, n.last_name].filter(function (x) { return !!x; }).join(' '); var out = [who, inputData.title].filter(function (x) { return !!x; }).join(', '); return out || null;",
        onUpdated: "inputData = inputData || {}; var n = inputData.name || {}; var who = [n.first_name, n.last_name].filter(function (x) { return !!x; }).join(' '); var out = [who, inputData.title].filter(function (x) { return !!x; }).join(', '); return out || null;"
      },
      display_if: {
        $and: [
          {
            [`${draft ? "draft-" : ""}policy-replacing`]: "yes"
          },
          {
            [`${draft ? "draft-" : ""}policy-replacement_assigned`]: "yes"
          }
        ]
      }
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_replacement_reason`,
      type: "radio_group",
      title: "10.2 Why are you replacing your existing policy?",
      options: [
        {
          value: "cost",
          label: "Cost"
        },
        {
          value: "advisor_recommendation",
          label: "Advisor recommendation"
        },
        {
          value: "better_features",
          label: "Better features/benefits"
        },
        {
          value: "more_suitable",
          label: "More suitable to current needs"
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
            [`${draft ? "draft-" : ""}policy-replacing`]: "yes"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-a8908_replacement_reason` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_replacement_reason_other`,
      type: "free_text_field",
      label: "Other reason (specify)",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${draft ? "draft-" : ""}policy-replacing`]: "yes"
          },
          {
            [`${draft ? "draft-" : ""}policy-a8908_replacement_reason`]: "other"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 80,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-a8908_replacement_reason_other` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-replacement_note`,
      type: "form_note",
      value: "Form required: if the new policy will replace an existing life insurance policy, follow the replacement disclosure requirements of the province or territory and provide any replacement disclosures (for example, a Life Insurance Replacement Disclosure, or in Quebec a Notice of Replacement of Insurance of Persons Contract) outside this workflow.",
      display_if: {
        [`${draft ? "draft-" : ""}policy-replacing`]: "yes"
      }
    }
  ].filter(({ should_compile }) => should_compile || should_compile === undefined);

  removeShouldCompile(fields);
  return applyDisplayIf(fields, display_if);
};
