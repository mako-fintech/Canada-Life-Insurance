/**
 * Consents, special requests and the witness.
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
      id: `${draft ? "draft-" : ""}policy-consent_heading`,
      type: "form_paragraph",
      value: "Consent to disclose additional information to your advisor. By signing, the insureds give consent to share additional information about them and their insurance application with the advisor, and the advisor agrees to use it only to help discuss insurance options and explain underwriting decisions."
    },
    {
      id: `${draft ? "draft-" : ""}investor_1-advisor_info_consent`,
      type: "radio_group",
      title: "First insured: indicate whether additional information may be shared with your advisor",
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
      eim: has_eim && !draft ? { pipeline_association_label: "Policy", field_key: "policy-investor_1_advisor_info_consent" } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-investor_1-advisor_info_consent` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}investor_2-advisor_info_consent`,
      type: "radio_group",
      title: "Joint insured: indicate whether additional information may be shared with your advisor",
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
            "context.second_insured": "yes"
          },
          {
            "context.advisor_or_client_driven": "advisor_led"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      eim: has_eim && !draft ? { pipeline_association_label: "Policy", field_key: "policy-investor_2_advisor_info_consent" } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-investor_2-advisor_info_consent` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-minor_child_advisor_info_consent`,
      type: "radio_group",
      title: "Minor child to be insured: indicate whether additional information may be shared with the advisor (the parent or legal guardian signing for the child chooses)",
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
        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
      },
      errors: {
        field_required: "Required"
      },
      eim: has_eim && !draft ? { pipeline_association_label: "Policy", field_key: "policy-minor_child_advisor_info_consent" } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-minor_child_advisor_info_consent` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-advisor_is_witness`,
      type: "radio_group",
      title: "Is the advisor the witness?",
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
      eim: has_eim && !draft ? { pipeline_association_label: "Policy", field_key: "policy-advisor_is_witness" } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-advisor_is_witness` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}witness-email`,
      type: "free_text_field",
      label: "Witness’s email address",
      validation: "email",
      required: required,
      display_if: {
        [`${draft ? "draft-" : ""}policy-advisor_is_witness`]: "no"
      },
      errors: {
        invalid_value: "Enter a valid value",
        field_required: "Required"
      },
      eim: has_eim && !draft ? { pipeline_association_label: "Policy", field_key: "policy-witness_email" } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-witness-email` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-witness_note`,
      type: "form_note",
      value: "The witness gets their own link to sign as witness, after the client.",
      display_if: {
        [`${draft ? "draft-" : ""}policy-advisor_is_witness`]: "no"
      }
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_special_requests`,
      type: "long_form_free_text_field",
      label: "Special requests (for example, different owners for each type of insurance)",
      display_if: {
        "context.application_form": "17-8908"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-a8908_special_requests` }] : undefined,
      editable: is_client ? true : undefined
    }
  ].filter(({ should_compile }) => should_compile || should_compile === undefined);

  removeShouldCompile(fields);
  return applyDisplayIf(fields, display_if);
};
