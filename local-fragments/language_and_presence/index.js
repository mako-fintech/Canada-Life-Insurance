/**
 * Language and presence with the advisor (17-8921 2.x, 17-8908 14.1 and 14.2).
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
      id: `${prefix}-language_heading`,
      type: "form_paragraph",
      value: "Your language",
      style: "background: #D5E8F9; padding: 8px; border-radius: 4px; border-left: 3px solid #2D8DE2; margin-bottom: 12px; display: inline-block; font-weight: bold; font-size: 14px;",
      display_if: {
        "context.application_form": "17-8921"
      },
      should_compile: !is_joint_insured
    },
    {
      id: `${prefix}-understands_english`,
      type: "radio_group",
      title: "Do you read, speak and understand English?",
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
      should_compile: !is_joint_insured,
      eim: hasEim("understands_english", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-understands_english` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-other_language`,
      type: "free_text_field",
      label: "If no, what language do you read, speak and understand?",
      required: required,
      display_if: {
        [`${prefix}-understands_english`]: "no"
      },
      errors: {
        field_required: "Required"
      },
      max_length: 53,
      should_compile: !is_joint_insured,
      eim: hasEim("other_language", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-other_language` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-translator`,
      type: "radio_group",
      title: "Who translated this application into the language you read, speak and understand?",
      options: [
        {
          value: "advisor",
          label: "Your advisor"
        },
        {
          value: "other_person",
          label: "The following person:"
        }
      ],
      required: required,
      display_if: {
        [`${prefix}-understands_english`]: "no"
      },
      errors: {
        field_required: "Required"
      },
      eim: has_eim && prefix === "investor_1" ? { pipeline_association_label: "Policy", field_key: "policy-investor_1_translator" } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-translator` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-translator_name`,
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
            [`${prefix}-understands_english`]: "no"
          },
          {
            [`${prefix}-translator`]: "other_person"
          }
        ]
      },
      errors: {
        first_name_required: "Required",
        last_name_required: "Required",
        field_required: "Required"
      },
      eim: has_eim && prefix === "investor_1" ? { pipeline_association_label: "Policy", field_key: "policy-investor_1_translator_name" } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-translator_name` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-translator_relationship`,
      type: "free_text_field",
      label: "Relationship to you",
      required: required,
      display_if: {
        $and: [
          {
            [`${prefix}-understands_english`]: "no"
          },
          {
            [`${prefix}-translator`]: "other_person"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 53,
      eim: has_eim && prefix === "investor_1" ? { pipeline_association_label: "Policy", field_key: "policy-investor_1_translator_relationship" } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-translator_relationship` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-present_with_advisor`,
      type: "radio_group",
      title: "Are you physically present with the advisor as they record your answers to the questions in this application?",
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-present_with_advisor` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-not_present_reason`,
      type: "free_text_field",
      label: "If no, please state why not",
      required: required,
      display_if: {
        [`${prefix}-present_with_advisor`]: "no"
      },
      errors: {
        field_required: "Required"
      },
      max_length: 75,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-not_present_reason` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-non_face_to_face_note`,
      type: "form_note",
      value: "Form required for non-face-to-face: the insured must also complete the Authorizations for non-face-to-face applications (form 17-8944), outside this workflow.",
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            [`${prefix}-present_with_advisor`]: "no"
          }
        ]
      }
    },
    {
      display_if: {
        "context.application_form": "17-8921"
      },
      id: `${prefix}-language_heading`,
      type: "form_paragraph",
      value: "Your language",
      style: "background: #D5E8F9; padding: 8px; border-radius: 4px; border-left: 3px solid #2D8DE2; margin-bottom: 12px; display: inline-block; font-weight: bold; font-size: 14px;",
      should_compile: is_joint_insured
    },
    {
      errors: {
        field_required: "Required"
      },
      id: `${prefix}-understands_english`,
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
      title: "Do you read, speak and understand English?",
      type: "radio_group",
      should_compile: is_joint_insured,
      eim: has_eim ? {
        field_key: "investor-understands_english",
        pipeline_association_label: "Investor 2"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-understands_english` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      display_if: {
        [`${prefix}-understands_english`]: "no"
      },
      errors: {
        field_required: "Required"
      },
      id: `${prefix}-other_language`,
      label: "If no, what language do you read, speak and understand?",
      max_length: 53,
      required: required,
      type: "free_text_field",
      should_compile: is_joint_insured,
      eim: has_eim ? {
        field_key: "investor-other_language",
        pipeline_association_label: "Investor 2"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-other_language` }] : undefined,
      editable: is_client ? true : undefined
    }
  ].filter(({ should_compile }) => should_compile || should_compile === undefined);

  removeShouldCompile(fields);
  return applyDisplayIf(fields, display_if);
};
