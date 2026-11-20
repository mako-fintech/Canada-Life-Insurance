/**
 * Beneficiary options, share division and the trustee question.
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
      id: `${draft ? "draft-" : ""}policy-beneficiary_option`,
      type: "radio_group",
      title: "4.1 Naming your primary beneficiaries. Check one of the following three main options:",
      options: [
        {
          value: "named",
          label: "You name the primary beneficiaries below"
        },
        {
          value: "joint_last_to_die",
          label: "For a joint last-to-die policy: You name the estate of the joint insured who dies last, except in the case of a My Par Gift policy. For a My Par Gift policy, you name the owner of the policy as beneficiary.",
          display_if: {
            "context.second_insured": "yes"
          }
        },
        {
          value: "joint_first_to_die",
          label: "For a joint first-to-die policy: You name the insured who survives the other insured, except in the case of a My Par Gift policy. For a My Par Gift policy, you name the owner of the policy as beneficiary.",
          display_if: {
            "context.second_insured": "yes"
          }
        }
      ],
      required: required,
      errors: {
        field_required: "Required"
      },
      display_if: {
        $or: [
          {
            $not: {
              "context.second_insured": "yes"
            }
          },
          {
            "context.second_insured": "yes"
          }
        ]
      },
      eim: hasEim("beneficiary_option", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-beneficiary_option` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-quebec_spouse_revocable`,
      type: "checkbox_group",
      title: "If your policy will be governed by Quebec law and your spouse is one of the insureds, the designation may be irrevocable unless you check this box (not applicable for My Par Gift policies):",
      options: [
        {
          value: "revocable",
          label: "Revocable"
        }
      ],
      eim: hasEim("quebec_spouse_revocable", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-quebec_spouse_revocable` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-contingent_option`,
      type: "radio_group",
      title: "4.2 Naming your contingent beneficiaries (in Quebec, subrogated beneficiaries). Check one:",
      options: [
        {
          value: "option_1",
          label: "Option 1: The contingent beneficiaries you name below replace the primary beneficiaries only if all primary beneficiaries do not survive the insured."
        },
        {
          value: "option_2",
          label: "Option 2: You’re providing other instructions on a separate sheet, skip to 4.3."
        }
      ],
      eim: hasEim("contingent_option", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-contingent_option` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-contingent_option_2_note`,
      type: "form_note",
      value: "Attach the separate sheet with the other contingent beneficiary instructions to the application outside this workflow. Include the date, application number, question number, owners’ and insureds’ names and signatures.",
      display_if: {
        [`${draft ? "draft-" : ""}policy-contingent_option`]: "option_2"
      }
    },
    {
      id: `${draft ? "draft-" : ""}policy-beneficiary_names_ifl`,
      type: "iframe_loader",
      src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
      height: "0px",
      input_mapping: {
        primary: `${draft ? "draft-" : ""}policy-primary_beneficiaries`,
        contingent: `${draft ? "draft-" : ""}policy-contingent_beneficiaries`
      },
      meta_data: {
        onRegistered: "inputData = inputData || {}; function nm(r) { if (!r) { return ''; } if (r.type === 'entity') { return r.entity_name || ''; } var n = r.name || {}; return [n.first_name, r.middle_name, n.last_name].filter(function (x) { return !!x; }).join(' '); } var p = Array.isArray(inputData.primary) ? inputData.primary : []; var c = Array.isArray(inputData.contingent) ? inputData.contingent : []; return {p1: nm(p[0]), p2: nm(p[1]), p3: nm(p[2]), p4: nm(p[3]), c1: nm(c[0]), c2: nm(c[1]), c3: nm(c[2])};",
        onUpdated: "inputData = inputData || {}; function nm(r) { if (!r) { return ''; } if (r.type === 'entity') { return r.entity_name || ''; } var n = r.name || {}; return [n.first_name, r.middle_name, n.last_name].filter(function (x) { return !!x; }).join(' '); } var p = Array.isArray(inputData.primary) ? inputData.primary : []; var c = Array.isArray(inputData.contingent) ? inputData.contingent : []; return {p1: nm(p[0]), p2: nm(p[1]), p3: nm(p[2]), p4: nm(p[3]), c1: nm(c[0]), c2: nm(c[1]), c3: nm(c[2])};"
      }
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_primary_share_option`,
      type: "radio_group",
      title: "If a primary beneficiary is not a survivor, how do we divide their share?",
      options: [
        {
          value: "option_1",
          label: "Option 1: Divide the share among your surviving primary beneficiaries (other than you or your estate, if named as a primary beneficiary)"
        },
        {
          value: "option_2",
          label: "Option 2: Divide the share among your secondary beneficiaries based on their percentages"
        }
      ],
      display_if: {
        "context.application_form": "17-8908"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-a8908_primary_share_option` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_primary_share_basis`,
      type: "radio_group",
      title: "Check a box below to tell us how to divide it:",
      options: [
        {
          value: "proportionately",
          label: "Proportionately, based on their percentages"
        },
        {
          value: "equally",
          label: "Equally, regardless of their percentages"
        }
      ],
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${draft ? "draft-" : ""}policy-a8908_primary_share_option`]: "option_1"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-a8908_primary_share_basis` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_secondary_share_option`,
      type: "radio_group",
      title: "If a secondary beneficiary is not a survivor, how do we divide their share?",
      options: [
        {
          value: "option_1",
          label: "Option 1: Divide the share among your surviving secondary beneficiaries (other than you or your estate, if named as a secondary beneficiary)"
        },
        {
          value: "option_2",
          label: "Option 2: Pay the deceased secondary beneficiary’s share to you or your estate"
        }
      ],
      display_if: {
        "context.application_form": "17-8908"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-a8908_secondary_share_option` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_secondary_share_basis`,
      type: "radio_group",
      title: "Check a box below to tell us how to divide it:",
      options: [
        {
          value: "proportionately",
          label: "Proportionately, based on their percentages"
        },
        {
          value: "equally",
          label: "Equally, regardless of their percentages"
        }
      ],
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${draft ? "draft-" : ""}policy-a8908_secondary_share_option`]: "option_1"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-a8908_secondary_share_basis` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_bene_ifl`,
      type: "iframe_loader",
      src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
      height: "0px",
      input_mapping: {
        option: `${draft ? "draft-" : ""}policy-beneficiary_option`,
        copt: `${draft ? "draft-" : ""}policy-contingent_option`,
        primary: `${draft ? "draft-" : ""}policy-primary_beneficiaries`,
        contingent: `${draft ? "draft-" : ""}policy-contingent_beneficiaries`,
        revocable: `${draft ? "draft-" : ""}policy-quebec_spouse_revocable`
      },
      meta_data: {
        onRegistered: "inputData = inputData || {}; function nm(r) { if (!r) { return ''; } if (r.type === 'entity') { return r.entity_name || ''; } var n = r.name || {};\n  return [n.first_name, r.middle_name, n.last_name].filter(function (x) { return !!x; }).join(' '); }\nfunction age(r) { if (!r || r.type === 'entity' || !r.birthdate) { return ''; } var p = String(r.birthdate).split('-'); var now = new Date();\n  var a = now.getFullYear() - parseInt(p[0], 10); var m = now.getMonth() + 1 - parseInt(p[1], 10); if (m < 0 || (m === 0 && now.getDate() < parseInt(p[2], 10))) { a = a - 1; } return String(a); }\nvar d = inputData, o = {};\nvar P = Array.isArray(d.primary) ? d.primary : [], S = Array.isArray(d.contingent) ? d.contingent : [];\no.option = d.option === 'joint_last_to_die' ? 'last_survivor' : d.option === 'joint_first_to_die' ? 'joint_first_to_die' : d.option === 'named' ? 'named' : '';\nif (d.option === 'named') {\n  P.slice(0, 4).forEach(function (r, i) { var k = 'p' + (i + 1) + '_'; o[k + 'name'] = nm(r); o[k + 'age'] = age(r); o[k + 'designation'] = r.designation || ''; o[k + 'relationship'] = r.relationship || ''; o[k + 'pct'] = r.percentage || ''; });\n  if (d.copt === 'option_1') { S.slice(0, 4).forEach(function (r, i) { var k = 's' + (i + 1) + '_'; o[k + 'name'] = nm(r); o[k + 'age'] = age(r); o[k + 'relationship'] = r.relationship || ''; o[k + 'pct'] = r.percentage || ''; }); }\n}\nif (d.revocable && d.revocable.revocable === 'revocable') { o.revocable = 'revocable'; if (d.option === 'joint_first_to_die') { o.fd_revocable = 'revocable'; } }\nreturn o;",
        onUpdated: "inputData = inputData || {}; function nm(r) { if (!r) { return ''; } if (r.type === 'entity') { return r.entity_name || ''; } var n = r.name || {};\n  return [n.first_name, r.middle_name, n.last_name].filter(function (x) { return !!x; }).join(' '); }\nfunction age(r) { if (!r || r.type === 'entity' || !r.birthdate) { return ''; } var p = String(r.birthdate).split('-'); var now = new Date();\n  var a = now.getFullYear() - parseInt(p[0], 10); var m = now.getMonth() + 1 - parseInt(p[1], 10); if (m < 0 || (m === 0 && now.getDate() < parseInt(p[2], 10))) { a = a - 1; } return String(a); }\nvar d = inputData, o = {};\nvar P = Array.isArray(d.primary) ? d.primary : [], S = Array.isArray(d.contingent) ? d.contingent : [];\no.option = d.option === 'joint_last_to_die' ? 'last_survivor' : d.option === 'joint_first_to_die' ? 'joint_first_to_die' : d.option === 'named' ? 'named' : '';\nif (d.option === 'named') {\n  P.slice(0, 4).forEach(function (r, i) { var k = 'p' + (i + 1) + '_'; o[k + 'name'] = nm(r); o[k + 'age'] = age(r); o[k + 'designation'] = r.designation || ''; o[k + 'relationship'] = r.relationship || ''; o[k + 'pct'] = r.percentage || ''; });\n  if (d.copt === 'option_1') { S.slice(0, 4).forEach(function (r, i) { var k = 's' + (i + 1) + '_'; o[k + 'name'] = nm(r); o[k + 'age'] = age(r); o[k + 'relationship'] = r.relationship || ''; o[k + 'pct'] = r.percentage || ''; }); }\n}\nif (d.revocable && d.revocable.revocable === 'revocable') { o.revocable = 'revocable'; if (d.option === 'joint_first_to_die') { o.fd_revocable = 'revocable'; } }\nreturn o;"
      },
      display_if: {
        "context.application_form": "17-8908"
      }
    },
    {
      id: `${draft ? "draft-" : ""}policy-trustee_heading`,
      type: "form_paragraph",
      value: "4.5 If a beneficiary is a minor when a death benefit is paid, you may want a trustee to receive the payment in trust on behalf of the minor beneficiary. You can appoint one trustee for all minor beneficiaries you’ve named. If you want separate trustees, attach instructions on a separate page outside this workflow. Don’t use this section if a trust already exists for the minor beneficiary or is provided for under a will, or if your policy will be governed by Quebec law."
    },
    {
      id: `${draft ? "draft-" : ""}policy-minor_trustee`,
      type: "radio_group",
      title: "Would you like to appoint a trustee for minor beneficiaries?",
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
      eim: hasEim("minor_trustee", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-minor_trustee` }] : undefined,
      editable: is_client ? true : undefined
    }
  ].filter(({ should_compile }) => should_compile || should_compile === undefined);

  removeShouldCompile(fields);
  return applyDisplayIf(fields, display_if);
};
