/**
 * The advisor's details by key: questions, information (advisor and email recipients) or exams.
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
      id: "advisor-questions_heading",
      type: "form_paragraph",
      value: "Questions for advisors. It is agreed that such information forms part of this application.",
      should_compile: key === "questions"
    },
    {
      id: "advisor-illustration_date",
      type: "date_field",
      label: "The product information is provided in the illustration dated",
      required: required,
      errors: {
        invalid_value: "Enter a valid date",
        field_required: "Required"
      },
      should_compile: key === "questions",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-advisor-illustration_date` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: "advisor-licensed_provinces",
      type: "free_text_field",
      label: "In what provinces are you licensed?",
      required: required,
      errors: {
        field_required: "Required"
      },
      display_if: {
        "context.application_form": {
          $ne: "17-8908"
        }
      },
      max_length: 58,
      should_compile: key === "questions",
      eim: has_eim ? {
        field_key: "employee-licensed_provinces",
        pipeline_association_label: "Advisor"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-advisor-licensed_provinces` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}investor_1-full_medical_exam`,
      type: "radio_group",
      title: "Advisor instruction: Is a full paramedical or medical examination for age and amount being completed for the first insured?",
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
            "context.advisor_or_client_driven": "client_led"
          },
          {
            "context.application_form": {
              $ne: "17-8908"
            }
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      should_compile: key === "questions",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-investor_1-full_medical_exam` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: "advisor-ownerid_heading",
      type: "form_paragraph",
      value: "Advisor’s confirmation (universal life and My Par Gift)",
      style: "background: #D5E8F9; padding: 8px; border-radius: 4px; border-left: 3px solid #2D8DE2; margin-bottom: 12px; display: inline-block; font-weight: bold; font-size: 14px;",
      display_if: {
        "context.policy-plan_type": {
          $in: [
            "universal_life",
            "my_par_gift"
          ]
        }
      },
      should_compile: key === "questions"
    },
    {
      id: "advisor-owner_id_seen",
      type: "radio_group",
      title: "Did you see the authentic, valid and current government-issued photo ID and then record the information in the physical presence of the individual identified?",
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
        "context.policy-plan_type": {
          $in: [
            "universal_life",
            "my_par_gift"
          ]
        }
      },
      errors: {
        field_required: "Required"
      },
      should_compile: key === "questions",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-advisor-owner_id_seen` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: "advisor-owner_names_ifl",
      type: "iframe_loader",
      src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
      height: "0px",
      input_mapping: {
        kind: "context.policy-owner_kind",
        t1: "context.owner-type",
        i1: "context.investor_1-name",
        i1m: "context.investor_1-middle_name",
        n1: "context.owner-name",
        n1m: "context.owner-middle_name",
        joint: "context.policy-joint_owner",
        t2: "context.joint_owner-type",
        i2: "context.investor_2-name",
        i2m: "context.investor_2-middle_name",
        n2: "context.joint_owner-name",
        n2m: "context.joint_owner-middle_name",
        tp: "context.policy-third_party",
        tpk: "context.third_party-kind",
        tpe: "context.third_party-entity_name",
        tpn: "context.third_party-name",
        tpm: "context.third_party-middle_name"
      },
      meta_data: {
        onRegistered: "inputData = inputData || {}; function nm(n, m) { n = n || {}; return [n.first_name, m, n.last_name].filter(function (x) { return !!x; }).join(' '); } var o1 = inputData.kind === 'entity' ? '' : (inputData.t1 === 'same_as_insured' ? nm(inputData.i1, inputData.i1m) : nm(inputData.n1, inputData.n1m)); var o2 = inputData.joint === 'yes' ? (inputData.t2 === 'same_as_joint_insured' ? nm(inputData.i2, inputData.i2m) : nm(inputData.n2, inputData.n2m)) : ''; var tp = inputData.tp === 'yes' ? (inputData.tpk === 'entity' ? (inputData.tpe || '') : nm(inputData.tpn, inputData.tpm)) : ''; return {owner_1: o1, owner_2: o2, third_party: tp};",
        onUpdated: "inputData = inputData || {}; function nm(n, m) { n = n || {}; return [n.first_name, m, n.last_name].filter(function (x) { return !!x; }).join(' '); } var o1 = inputData.kind === 'entity' ? '' : (inputData.t1 === 'same_as_insured' ? nm(inputData.i1, inputData.i1m) : nm(inputData.n1, inputData.n1m)); var o2 = inputData.joint === 'yes' ? (inputData.t2 === 'same_as_joint_insured' ? nm(inputData.i2, inputData.i2m) : nm(inputData.n2, inputData.n2m)) : ''; var tp = inputData.tp === 'yes' ? (inputData.tpk === 'entity' ? (inputData.tpe || '') : nm(inputData.tpn, inputData.tpm)) : ''; return {owner_1: o1, owner_2: o2, third_party: tp};"
      },
      display_if: {
        "context.policy-plan_type": {
          $in: [
            "universal_life",
            "my_par_gift"
          ]
        }
      },
      should_compile: key === "questions"
    },
    {
      id: "advisor-owner_1_id_verified",
      type: "date_field",
      label: "Date ID verified in person: first owner",
      required: required,
      display_if: {
        $and: [
          {
            "context.policy-plan_type": {
              $in: [
                "universal_life",
                "my_par_gift"
              ]
            }
          },
          {
            "advisor-owner_id_seen": "yes"
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid date",
        field_required: "Required"
      },
      should_compile: key === "questions",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-advisor-owner_1_id_verified` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: "advisor-owner_2_id_verified",
      type: "date_field",
      label: "Date ID verified in person: joint owner",
      display_if: {
        $and: [
          {
            "context.policy-plan_type": {
              $in: [
                "universal_life",
                "my_par_gift"
              ]
            }
          },
          {
            "advisor-owner_id_seen": "yes"
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid date"
      },
      should_compile: key === "questions",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-advisor-owner_2_id_verified` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: "advisor-third_party_id",
      type: "free_text_field",
      label: "Third party ID",
      display_if: {
        $and: [
          {
            "context.policy-plan_type": {
              $in: [
                "universal_life",
                "my_par_gift"
              ]
            }
          },
          {
            "advisor-owner_id_seen": "yes"
          }
        ]
      },
      max_length: 49,
      should_compile: key === "questions",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-advisor-third_party_id` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: "advisor-third_party_id_verified",
      type: "date_field",
      label: "Date ID verified in person: third party",
      display_if: {
        $and: [
          {
            "context.policy-plan_type": {
              $in: [
                "universal_life",
                "my_par_gift"
              ]
            }
          },
          {
            "advisor-owner_id_seen": "yes"
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid date"
      },
      should_compile: key === "questions",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-advisor-third_party_id_verified` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: "advisor-ownerid_no_note",
      type: "form_note",
      value: "If no: meet with the owner and complete a Policyowner identification form outside this workflow, as the form’s instructions describe.",
      display_if: {
        $and: [
          {
            "context.policy-plan_type": {
              $in: [
                "universal_life",
                "my_par_gift"
              ]
            }
          },
          {
            "advisor-owner_id_seen": "no"
          }
        ]
      },
      should_compile: key === "questions"
    },
    {
      id: "advisor-information_heading",
      type: "form_paragraph",
      value: "Advisor information. The advisor listed first will be the servicing advisor.",
      should_compile: key === "information"
    },
    {
      id: "advisor-servicing_name",
      type: "name_field",
      title: "Advisor 1 (servicing advisor)",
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
      should_compile: key === "information",
      eim: has_eim ? {
        field_key: "employee-name",
        pipeline_association_label: "Advisor"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-advisor-servicing_name` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: "advisor-servicing_middle_name",
      type: "free_text_field",
      label: "Middle name",
      should_compile: key === "information",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-advisor-servicing_middle_name` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: "advisor-servicing_centre",
      type: "free_text_field",
      label: "Product solutions centre",
      required: required,
      errors: {
        field_required: "Required"
      },
      should_compile: key === "information",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-advisor-servicing_centre` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: "advisor-servicing_code",
      type: "free_text_field",
      label: "Advisor code",
      required: required,
      errors: {
        field_required: "Required"
      },
      should_compile: key === "information",
      eim: has_eim ? {
        field_key: "employee-advisor_code",
        pipeline_association_label: "Advisor"
      } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-advisor-servicing_code` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: "advisor-servicing_commission_pct",
      type: "number_field",
      label: "Share of the commission they’ll receive (%)",
      min: 0,
      max: 100,
      required: required,
      errors: {
        invalid_value: "Enter a valid number",
        field_required: "Required"
      },
      should_compile: key === "information",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-advisor-servicing_commission_pct` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: "advisor-other_advisors_added",
      type: "radio_group",
      title: "Are any other advisors sharing the commission?",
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
      should_compile: key === "information",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-advisor-other_advisors_added` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: "advisor-other_advisors",
      type: "multi_sub_form",
      title: "Other advisors sharing the commission",
      display_if: {
        "advisor-other_advisors_added": "yes"
      },
      max: 2,
      button_text: "Add an advisor",
      remove_text: "Remove",
      fields: [
        {
          id: "name",
          type: "name_field",
          title: "Name",
          label: {
            first_name: "First name",
            last_name: "Last name"
          },
          required: true,
          errors: {
            first_name_required: "Required",
            last_name_required: "Required",
            field_required: "Required"
          }
        },
        {
          id: "middle_name",
          type: "free_text_field",
          label: "Middle name"
        },
        {
          id: "centre",
          type: "free_text_field",
          label: "Product solutions centre",
          required: true,
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "code",
          type: "free_text_field",
          label: "Advisor code",
          required: true,
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "commission_pct",
          type: "number_field",
          label: "Share of the commission they’ll receive (%)",
          min: 0,
          max: 100,
          required: true,
          errors: {
            invalid_value: "Enter a valid number",
            field_required: "Required"
          }
        }
      ],
      should_compile: key === "information",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-advisor-other_advisors` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: "advisor-commission_validator",
      type: "iframe_loader",
      src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
      height: "0px",
      input_mapping: {
        servicing: "advisor-servicing_commission_pct",
        others_added: "advisor-other_advisors_added",
        others: "advisor-other_advisors"
      },
      meta_data: {
        onRegistered: "inputData = inputData || {}; function n(v) { return v === undefined || v === null || String(v).trim() === '' ? 0 : parseFloat(String(v)); } var rows = inputData.others_added === 'yes' && Array.isArray(inputData.others) ? inputData.others : []; var total = n(inputData.servicing); rows.forEach(function (r) { total += n(r && r.commission_pct); }); return Math.abs(total - 100) < 0.001;",
        onUpdated: "inputData = inputData || {}; function n(v) { return v === undefined || v === null || String(v).trim() === '' ? 0 : parseFloat(String(v)); } var rows = inputData.others_added === 'yes' && Array.isArray(inputData.others) ? inputData.others : []; var total = n(inputData.servicing); rows.forEach(function (r) { total += n(r && r.commission_pct); }); return Math.abs(total - 100) < 0.001;"
      },
      required: required,
      errors: {
        field_required: "The advisors’ shares of the commission must total 100%."
      },
      should_compile: key === "information"
    },
    {
      id: "advisor-email_recipients_added",
      type: "radio_group",
      title: "Are any additional individuals authorized by the advisor to receive emails relating to this application, not already identified in your New Business advisor preferences?",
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
      should_compile: key === "information",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-advisor-email_recipients_added` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: "advisor-email_recipients",
      type: "multi_sub_form",
      title: "Individuals authorized to receive emails",
      display_if: {
        "advisor-email_recipients_added": "yes"
      },
      max: 3,
      button_text: "Add a person",
      remove_text: "Remove",
      fields: [
        {
          id: "name",
          type: "name_field",
          title: "Name of person",
          label: {
            first_name: "First name",
            last_name: "Last name"
          },
          required: true,
          errors: {
            first_name_required: "Required",
            last_name_required: "Required",
            field_required: "Required"
          }
        },
        {
          id: "middle_name",
          type: "free_text_field",
          label: "Middle name"
        },
        {
          id: "email",
          type: "free_text_field",
          label: "Email address",
          validation: "email",
          required: true,
          errors: {
            invalid_value: "Enter a valid value",
            field_required: "Required"
          }
        },
        {
          id: "relationship",
          type: "free_text_field",
          label: "Relationship to the advisor",
          required: true,
          errors: {
            field_required: "Required"
          }
        }
      ],
      should_compile: key === "information",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-advisor-email_recipients` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: "advisor-exam_required",
      type: "radio_group",
      title: "Does this application require a paramedical exam or medical test?",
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
      should_compile: key === "exams",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-advisor-exam_required` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: "advisor-exam_arrangements",
      type: "checkbox_group",
      title: "If yes, how will you obtain the medical information?",
      options: [
        {
          value: "we_arrange",
          label: "You want us to arrange for the medical exam or test"
        },
        {
          value: "canada_life_policy",
          label: "You want us to use the information from Canada Life policy number:"
        },
        {
          value: "other_company",
          label: "You want us to get the information from another insurance company:"
        },
        {
          value: "you_arrange",
          label: "You will arrange to get the information from the paramedical company as identified below"
        }
      ],
      required: required,
      display_if: {
        "advisor-exam_required": "yes"
      },
      errors: {
        field_required: "Required"
      },
      should_compile: key === "exams",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-advisor-exam_arrangements` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: "advisor-exam_cl_policy_number",
      type: "free_text_field",
      label: "Canada Life policy number",
      required: required,
      display_if: {
        $and: [
          {
            "advisor-exam_required": "yes"
          },
          {
            "advisor-exam_arrangements.canada_life_policy": "canada_life_policy"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 27,
      should_compile: key === "exams",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-advisor-exam_cl_policy_number` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: "advisor-exam_evidence_note",
      type: "form_note",
      value: "Double check! Evidence is good for 12 months for ages 70 and under and for 6 months for ages over 70.",
      display_if: {
        $and: [
          {
            "advisor-exam_required": "yes"
          },
          {
            "advisor-exam_arrangements.canada_life_policy": "canada_life_policy"
          }
        ]
      },
      should_compile: key === "exams"
    },
    {
      id: "advisor-exam_other_company",
      type: "free_text_field",
      label: "Name of insurance company",
      required: required,
      display_if: {
        $and: [
          {
            "advisor-exam_required": "yes"
          },
          {
            "advisor-exam_arrangements.other_company": "other_company"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 50,
      should_compile: key === "exams",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-advisor-exam_other_company` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: "advisor-exam_other_policy_number",
      type: "free_text_field",
      label: "Policy or application number from that company",
      required: required,
      display_if: {
        $and: [
          {
            "advisor-exam_required": "yes"
          },
          {
            "advisor-exam_arrangements.other_company": "other_company"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 41,
      should_compile: key === "exams",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-advisor-exam_other_policy_number` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: "advisor-exam_first_insured_heading",
      type: "form_paragraph",
      value: "First insured: complete only if you will be arranging the medical information.",
      display_if: {
        $and: [
          {
            "advisor-exam_required": "yes"
          },
          {
            "advisor-exam_arrangements.you_arrange": "you_arrange"
          }
        ]
      },
      should_compile: key === "exams"
    },
    {
      id: "advisor-insured_1_examiner_kind",
      type: "radio_group",
      title: "Is it a paramedical company or an examiner (a person)?",
      options: [
        {
          value: "company",
          label: "A paramedical company"
        },
        {
          value: "examiner",
          label: "An examiner (a person)"
        }
      ],
      required: required,
      display_if: {
        $and: [
          {
            "advisor-exam_required": "yes"
          },
          {
            "advisor-exam_arrangements.you_arrange": "you_arrange"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      should_compile: key === "exams",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-advisor-insured_1_examiner_kind` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: "advisor-insured_1_exam_company",
      type: "free_text_field",
      label: "Name of paramedical company",
      required: required,
      display_if: {
        $and: [
          {
            $and: [
              {
                "advisor-exam_required": "yes"
              },
              {
                "advisor-exam_arrangements.you_arrange": "you_arrange"
              }
            ]
          },
          {
            "advisor-insured_1_examiner_kind": "company"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 76,
      should_compile: key === "exams",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-advisor-insured_1_exam_company` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: "advisor-insured_1_examiner_name",
      type: "name_field",
      title: "Name of examiner",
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
                "advisor-exam_required": "yes"
              },
              {
                "advisor-exam_arrangements.you_arrange": "you_arrange"
              }
            ]
          },
          {
            "advisor-insured_1_examiner_kind": "examiner"
          }
        ]
      },
      errors: {
        first_name_required: "Required",
        last_name_required: "Required",
        field_required: "Required"
      },
      should_compile: key === "exams",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-advisor-insured_1_examiner_name` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: "advisor-insured_1_appointment_date",
      type: "date_field",
      label: "If known, date of appointment",
      display_if: {
        $and: [
          {
            "advisor-exam_required": "yes"
          },
          {
            "advisor-exam_arrangements.you_arrange": "you_arrange"
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid date"
      },
      should_compile: key === "exams",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-advisor-insured_1_appointment_date` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: "advisor-insured_1_tests",
      type: "checkbox_group",
      title: "Tests you’ve ordered (check all that apply):",
      options: [
        {
          value: "paramedical",
          label: "Paramedical"
        },
        {
          value: "vitals",
          label: "Vitals"
        },
        {
          value: "medical_exam",
          label: "Medical exam"
        },
        {
          value: "stress_ecg",
          label: "Stress ECG"
        },
        {
          value: "blood_profile",
          label: "Blood profile"
        },
        {
          value: "resting_ecg",
          label: "Resting ECG"
        },
        {
          value: "urine_specimen",
          label: "Urine specimen"
        },
        {
          value: "other",
          label: "Other:"
        },
        {
          value: "non_medical",
          label: "Non-medical"
        },
        {
          value: "chest_xray",
          label: "Chest X-ray"
        }
      ],
      required: required,
      display_if: {
        $and: [
          {
            "advisor-exam_required": "yes"
          },
          {
            "advisor-exam_arrangements.you_arrange": "you_arrange"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      should_compile: key === "exams",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-advisor-insured_1_tests` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: "advisor-insured_1_tests_other",
      type: "free_text_field",
      label: "Other test",
      required: required,
      display_if: {
        $and: [
          {
            $and: [
              {
                "advisor-exam_required": "yes"
              },
              {
                "advisor-exam_arrangements.you_arrange": "you_arrange"
              }
            ]
          },
          {
            "advisor-insured_1_tests.other": "other"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 41,
      should_compile: key === "exams",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-advisor-insured_1_tests_other` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: "advisor-exam_joint_insured_heading",
      type: "form_paragraph",
      value: "Joint insured: complete only if you will be arranging the medical information.",
      display_if: {
        $and: [
          {
            "advisor-exam_required": "yes"
          },
          {
            "advisor-exam_arrangements.you_arrange": "you_arrange"
          },
          {
            "context.second_insured": "yes"
          }
        ]
      },
      should_compile: key === "exams"
    },
    {
      id: "advisor-insured_2_examiner_kind",
      type: "radio_group",
      title: "Is it a paramedical company or an examiner (a person)?",
      options: [
        {
          value: "company",
          label: "A paramedical company"
        },
        {
          value: "examiner",
          label: "An examiner (a person)"
        }
      ],
      required: required,
      display_if: {
        $and: [
          {
            "advisor-exam_required": "yes"
          },
          {
            "advisor-exam_arrangements.you_arrange": "you_arrange"
          },
          {
            "context.second_insured": "yes"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      should_compile: key === "exams",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-advisor-insured_2_examiner_kind` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: "advisor-insured_2_exam_company",
      type: "free_text_field",
      label: "Name of paramedical company",
      required: required,
      display_if: {
        $and: [
          {
            $and: [
              {
                "advisor-exam_required": "yes"
              },
              {
                "advisor-exam_arrangements.you_arrange": "you_arrange"
              },
              {
                "context.second_insured": "yes"
              }
            ]
          },
          {
            "advisor-insured_2_examiner_kind": "company"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 76,
      should_compile: key === "exams",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-advisor-insured_2_exam_company` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: "advisor-insured_2_examiner_name",
      type: "name_field",
      title: "Name of examiner",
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
                "advisor-exam_required": "yes"
              },
              {
                "advisor-exam_arrangements.you_arrange": "you_arrange"
              },
              {
                "context.second_insured": "yes"
              }
            ]
          },
          {
            "advisor-insured_2_examiner_kind": "examiner"
          }
        ]
      },
      errors: {
        first_name_required: "Required",
        last_name_required: "Required",
        field_required: "Required"
      },
      should_compile: key === "exams",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-advisor-insured_2_examiner_name` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: "advisor-insured_2_appointment_date",
      type: "date_field",
      label: "If known, date of appointment",
      display_if: {
        $and: [
          {
            "advisor-exam_required": "yes"
          },
          {
            "advisor-exam_arrangements.you_arrange": "you_arrange"
          },
          {
            "context.second_insured": "yes"
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid date"
      },
      should_compile: key === "exams",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-advisor-insured_2_appointment_date` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: "advisor-insured_2_tests",
      type: "checkbox_group",
      title: "Tests you’ve ordered (check all that apply):",
      options: [
        {
          value: "paramedical",
          label: "Paramedical"
        },
        {
          value: "vitals",
          label: "Vitals"
        },
        {
          value: "medical_exam",
          label: "Medical exam"
        },
        {
          value: "stress_ecg",
          label: "Stress ECG"
        },
        {
          value: "blood_profile",
          label: "Blood profile"
        },
        {
          value: "resting_ecg",
          label: "Resting ECG"
        },
        {
          value: "urine_specimen",
          label: "Urine specimen"
        },
        {
          value: "other",
          label: "Other:"
        },
        {
          value: "non_medical",
          label: "Non-medical"
        },
        {
          value: "chest_xray",
          label: "Chest X-ray"
        }
      ],
      required: required,
      display_if: {
        $and: [
          {
            "advisor-exam_required": "yes"
          },
          {
            "advisor-exam_arrangements.you_arrange": "you_arrange"
          },
          {
            "context.second_insured": "yes"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      should_compile: key === "exams",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-advisor-insured_2_tests` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: "advisor-insured_2_tests_other",
      type: "free_text_field",
      label: "Other test",
      required: required,
      display_if: {
        $and: [
          {
            $and: [
              {
                "advisor-exam_required": "yes"
              },
              {
                "advisor-exam_arrangements.you_arrange": "you_arrange"
              },
              {
                "context.second_insured": "yes"
              }
            ]
          },
          {
            "advisor-insured_2_tests.other": "other"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 41,
      should_compile: key === "exams",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-advisor-insured_2_tests_other` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: "advisor-special_instructions",
      type: "radio_group",
      title: "Does this application require explanation or special instructions?",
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
        "context.application_form": {
          $ne: "17-8908"
        }
      },
      should_compile: key === "exams",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-advisor-special_instructions` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: "advisor-special_instructions_text",
      type: "long_form_free_text_field",
      label: "Explanation or special instructions",
      required: required,
      display_if: {
        $and: [
          {
            "advisor-special_instructions": "yes"
          },
          {
            "context.application_form": {
              $ne: "17-8908"
            }
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      should_compile: key === "exams",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-advisor-special_instructions_text` }] : undefined,
      editable: is_client ? true : undefined
    }
  ].filter(({ should_compile }) => should_compile || should_compile === undefined);

  removeShouldCompile(fields);
  return applyDisplayIf(fields, display_if);
};
