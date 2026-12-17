/**
 * Who owns the policy, who signs, 4.2 d), the notifications address and the buy/sell owner.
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
      id: `${draft ? "draft-" : ""}policy-owner_kind`,
      type: "radio_group",
      title: "Who will own the policy?",
      options: [
        {
          value: "person",
          label: "A person, or two persons"
        },
        {
          value: "entity",
          label: "An entity: a corporation, partnership, trust, estate (succession), association or other legal person"
        }
      ],
      required: required,
      errors: {
        field_required: "Required"
      },
      eim: hasEim("owner_kind", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-owner_kind` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}owner-type`,
      type: "radio_group",
      title: "Information about the first owner",
      options: [
        {
          value: "same_as_insured",
          label: "Same as the first insured person"
        },
        {
          value: "as_named",
          label: "As named below"
        }
      ],
      required: required,
      display_if: {
        [`${draft ? "draft-" : ""}policy-owner_kind`]: "person"
      },
      errors: {
        field_required: "Required"
      },
      eim: hasEim("owner_1_type", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-owner-type` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-investor_1_signs_as_owner`,
      type: "data_injector",
      value: "yes",
      display_if: {
        $and: [
          {
            [`${draft ? "draft-" : ""}policy-owner_kind`]: "person"
          },
          {
            [`${draft ? "draft-" : ""}owner-type`]: "same_as_insured"
          }
        ]
      }
    },
    {
      id: `${draft ? "draft-" : ""}policy-owner_signs_as_owner`,
      type: "data_injector",
      value: "yes",
      display_if: {
        $or: [
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-owner_kind`]: "person"
              },
              {
                [`${draft ? "draft-" : ""}owner-type`]: "as_named"
              }
            ]
          },
          {
            [`${draft ? "draft-" : ""}policy-owner_kind`]: "entity"
          }
        ]
      }
    },
    {
      id: `${draft ? "draft-" : ""}owner-proprietorship_name`,
      type: "free_text_field",
      label: "Name of proprietorship (if applicable)",
      display_if: {
        $and: [
          {
            [`${draft ? "draft-" : ""}policy-owner_kind`]: "person"
          },
          {
            [`${draft ? "draft-" : ""}owner-type`]: "as_named"
          }
        ]
      },
      max_length: 96,
      eim: hasEim("owner_1_proprietorship_name", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-owner-proprietorship_name` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-joint_owner`,
      type: "radio_group",
      title: "Is there a joint owner?",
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
        [`${draft ? "draft-" : ""}policy-owner_kind`]: "person"
      },
      errors: {
        field_required: "Required"
      },
      eim: hasEim("joint_owner", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-joint_owner` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-joint_owner_note`,
      type: "form_note",
      value: "A sole proprietor may not be the joint owner.",
      display_if: {
        [`${draft ? "draft-" : ""}policy-owner_kind`]: "person"
      }
    },
    {
      id: `${draft ? "draft-" : ""}joint_owner-type`,
      type: "radio_group",
      title: "Information about the joint owner",
      options: [
        {
          value: "same_as_joint_insured",
          label: "Same as the joint insured person",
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
                "context.second_insured": "yes"
              }
            ]
          }
        },
        {
          value: "as_named",
          label: "As named below"
        }
      ],
      required: required,
      display_if: {
        $or: [
          {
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
                "context.second_insured": "yes"
              }
            ]
          },
          {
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
                "context.second_insured": {
                  $ne: "yes"
                }
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      eim: hasEim("owner_2_type", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-joint_owner-type` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-investor_2_signs_as_owner`,
      type: "data_injector",
      value: "yes",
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
            [`${draft ? "draft-" : ""}joint_owner-type`]: "same_as_joint_insured"
          }
        ]
      }
    },
    {
      id: `${draft ? "draft-" : ""}policy-joint_owner_signs_as_owner`,
      type: "data_injector",
      value: "yes",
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
            [`${draft ? "draft-" : ""}joint_owner-type`]: "as_named"
          }
        ]
      }
    },
    {
      id: `${draft ? "draft-" : ""}policy-entity_form_note`,
      type: "form_note",
      value: "Form required for an entity: if the owner applying for universal or participating life insurance is an entity, complete the International tax classification for an entity (form 17-8945) outside this workflow.",
      display_if: {
        $and: [
          {
            [`${draft ? "draft-" : ""}policy-owner_kind`]: "entity"
          },
          {
            "context.policy-plan_type": {
              $in: [
                "participating",
                "universal_life",
                "my_par_gift"
              ]
            }
          }
        ]
      }
    },
    {
      id: `${draft ? "draft-" : ""}policy-entity_heading`,
      type: "form_paragraph",
      value: "Information about the entity",
      style: "background: #D5E8F9; padding: 8px; border-radius: 4px; border-left: 3px solid #2D8DE2; margin-bottom: 12px; display: inline-block; font-weight: bold; font-size: 14px;",
      display_if: {
        [`${draft ? "draft-" : ""}policy-owner_kind`]: "entity"
      }
    },
    {
      id: `${draft ? "draft-" : ""}policy-f8_owner_heading`,
      type: "form_paragraph",
      value: "17-8908 owner questions",
      style: "background: #D5E8F9; padding: 8px; border-radius: 4px; border-left: 3px solid #2D8DE2; margin-bottom: 12px; display: inline-block; font-weight: bold; font-size: 14px;",
      display_if: {
        "context.application_form": "17-8908"
      }
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_owner_1_advice`,
      type: "radio_group",
      title: "First owner: d) Is this proposed insurance based on a recommendation made by your advisor following an analysis of your current financial situation and personal obligations?",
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
        "context.application_form": "17-8908"
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-a8908_owner_1_advice` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_owner_2_advice`,
      type: "radio_group",
      title: "Second owner: d) Is this proposed insurance based on a recommendation made by your advisor following an analysis of your current financial situation and personal obligations?",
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
            "context.application_form": "17-8908"
          },
          {
            [`${draft ? "draft-" : ""}policy-joint_owner`]: "yes"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-a8908_owner_2_advice` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_notify_address_option`,
      type: "radio_group",
      title: "Address for future notifications",
      options: [
        {
          value: "first_insured",
          label: "Same as first insured’s home address"
        },
        {
          value: "first_owner",
          label: "Same as first owner’s address"
        },
        {
          value: "other",
          label: "Another address"
        }
      ],
      required: required,
      display_if: {
        "context.application_form": "17-8908"
      },
      errors: {
        field_required: "Required"
      },
      eim: has_eim && !draft ? { pipeline_association_label: "Policy", field_key: "policy-a8908_notify_address_option" } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-a8908_notify_address_option` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_notify_address`,
      type: "address_field",
      title: "Address for future notifications",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${draft ? "draft-" : ""}policy-a8908_notify_address_option`]: "other"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      eim: has_eim && !draft ? { pipeline_association_label: "Policy", field_key: "policy-a8908_notify_address" } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-a8908_notify_address` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_notify_address_line`,
      type: "iframe_loader",
      src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
      height: "0px",
      input_mapping: {
        address: `${draft ? "draft-" : ""}policy-a8908_notify_address`
      },
      meta_data: {
        onRegistered: "inputData = inputData || {}; var a = inputData.address || {}; var num = [a.unit_number, a.building_number].filter(function (x) { return !!x; }).join('-'); var line = [num, a.street_name].filter(function (x) { return !!x; }).join(' '); return line || null;",
        onUpdated: "inputData = inputData || {}; var a = inputData.address || {}; var num = [a.unit_number, a.building_number].filter(function (x) { return !!x; }).join('-'); var line = [num, a.street_name].filter(function (x) { return !!x; }).join(' '); return line || null;"
      },
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${draft ? "draft-" : ""}policy-a8908_notify_address_option`]: "other"
          }
        ]
      }
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_notify_location`,
      type: "free_text_field",
      label: "The physical location of the residence or principal place of business, if the address is a P.O. box",
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${draft ? "draft-" : ""}policy-a8908_notify_address_option`]: "other"
          }
        ]
      },
      max_length: 101,
      eim: has_eim && !draft ? { pipeline_association_label: "Policy", field_key: "policy-a8908_notify_location" } : undefined,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-a8908_notify_location` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_owners_ifl`,
      type: "iframe_loader",
      src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
      height: "0px",
      input_mapping: {
        kind: `${draft ? "draft-" : ""}policy-owner_kind`,
        t1: `${draft ? "draft-" : ""}owner-type`,
        joint: `${draft ? "draft-" : ""}policy-joint_owner`,
        t2: `${draft ? "draft-" : ""}joint_owner-type`,
        etype: `${draft ? "draft-" : ""}entity-type`,
        ename: `${draft ? "draft-" : ""}entity-legal_name`,
        ea: `${draft ? "draft-" : ""}entity-mailing_address`,
        el: `${draft ? "draft-" : ""}entity-physical_location`,
        ebn: `${draft ? "draft-" : ""}entity-business_number`,
        eneq: `${draft ? "draft-" : ""}entity-neq_or_ein`,
        sopt: `${draft ? "draft-" : ""}policy-owner_survivorship_option`,
        snq: `${draft ? "draft-" : ""}policy-survivorship_non_quebec`,
        sq: `${draft ? "draft-" : ""}policy-survivorship_quebec`,
        n1: `${draft ? "draft-" : ""}owner-name`,
        n1m: `${draft ? "draft-" : ""}owner-middle_name`,
        n1b: `${draft ? "draft-" : ""}owner-birthdate`,
        n1s: `${draft ? "draft-" : ""}owner-sex`,
        n1r: `${draft ? "draft-" : ""}owner-relationship`,
        n1a: `${draft ? "draft-" : ""}owner-mailing_address`,
        n1l: `${draft ? "draft-" : ""}owner-residence_location`,
        n1sin: `${draft ? "draft-" : ""}owner-sin`,
        n2: `${draft ? "draft-" : ""}joint_owner-name`,
        n2m: `${draft ? "draft-" : ""}joint_owner-middle_name`,
        n2b: `${draft ? "draft-" : ""}joint_owner-birthdate`,
        n2s: `${draft ? "draft-" : ""}joint_owner-sex`,
        n2r: `${draft ? "draft-" : ""}joint_owner-relationship`,
        n2a: `${draft ? "draft-" : ""}joint_owner-mailing_address`,
        n2l: `${draft ? "draft-" : ""}joint_owner-residence_location`,
        n2sin: `${draft ? "draft-" : ""}joint_owner-sin`
      },
      meta_data: {
        onRegistered: "inputData = inputData || {}; function nm(n, m) { n = n || {}; return [n.first_name, m, n.last_name].filter(function (x) { return !!x; }).join(' '); }\nfunction ln(a) { a = a || {}; var num = [a.unit_number, a.building_number].filter(function (x) { return !!x; }).join('-'); return [num, a.street_name].filter(function (x) { return !!x; }).join(' '); }\nvar d = inputData, o = {};\nvar person = d.kind === 'person', entity = d.kind === 'entity', joint = person && d.joint === 'yes';\nvar o1ins = person && d.t1 === 'same_as_insured', o2ins = joint && d.t2 === 'same_as_joint_insured';\nif (o1ins && !joint) { o.all_products = 'first_insured'; } else if (o1ins && o2ins) { o.life = 'both_insureds'; o.ci = 'first_insured'; } else if (person || entity) { o.all_products = 'other_named'; }\nfunction person_block(p, n, m, b, s, r, a, l, sin) { o[p + 'name'] = nm(n, m); o[p + 'birthdate'] = b || ''; o[p + 'sex'] = s || ''; o[p + 'relationship'] = r || '';\n  a = a || {}; o[p + 'address'] = ln(a); o[p + 'city'] = a.city || ''; o[p + 'province'] = a.state_province_code || ''; o[p + 'postal'] = a.postal_code || ''; o[p + 'location'] = l || ''; o[p + 'sin'] = sin || ''; }\nif (person && d.t1 === 'as_named') { person_block('o1_', d.n1, d.n1m, d.n1b, d.n1s, d.n1r, d.n1a, d.n1l, d.n1sin); }\nif (entity) { o.o1_name = d.ename || ''; var ea = d.ea || {}; o.o1_address = ln(ea); o.o1_city = ea.city || ''; o.o1_province = ea.state_province_code || '';\n  o.o1_postal = ea.postal_code || ''; o.o1_location = d.el || ''; o.o1_bn = d.ebn || ''; o.o1_neq = d.eneq || ''; }\nif (joint && d.t2 === 'as_named') { person_block('o2_', d.n2, d.n2m, d.n2b, d.n2s, d.n2r, d.n2a, d.n2l, d.n2sin); }\nif (d.sopt === 'as_indicated') { o.survivorship = d.snq === 'to_surviving_owner' ? 'nq_surviving' : d.snq === 'to_estate' ? 'nq_estate' : d.sq === 'to_estate' ? 'q_estate' : d.sq === 'to_surviving_owner' ? 'q_surviving' : ''; }\nreturn o;",
        onUpdated: "inputData = inputData || {}; function nm(n, m) { n = n || {}; return [n.first_name, m, n.last_name].filter(function (x) { return !!x; }).join(' '); }\nfunction ln(a) { a = a || {}; var num = [a.unit_number, a.building_number].filter(function (x) { return !!x; }).join('-'); return [num, a.street_name].filter(function (x) { return !!x; }).join(' '); }\nvar d = inputData, o = {};\nvar person = d.kind === 'person', entity = d.kind === 'entity', joint = person && d.joint === 'yes';\nvar o1ins = person && d.t1 === 'same_as_insured', o2ins = joint && d.t2 === 'same_as_joint_insured';\nif (o1ins && !joint) { o.all_products = 'first_insured'; } else if (o1ins && o2ins) { o.life = 'both_insureds'; o.ci = 'first_insured'; } else if (person || entity) { o.all_products = 'other_named'; }\nfunction person_block(p, n, m, b, s, r, a, l, sin) { o[p + 'name'] = nm(n, m); o[p + 'birthdate'] = b || ''; o[p + 'sex'] = s || ''; o[p + 'relationship'] = r || '';\n  a = a || {}; o[p + 'address'] = ln(a); o[p + 'city'] = a.city || ''; o[p + 'province'] = a.state_province_code || ''; o[p + 'postal'] = a.postal_code || ''; o[p + 'location'] = l || ''; o[p + 'sin'] = sin || ''; }\nif (person && d.t1 === 'as_named') { person_block('o1_', d.n1, d.n1m, d.n1b, d.n1s, d.n1r, d.n1a, d.n1l, d.n1sin); }\nif (entity) { o.o1_name = d.ename || ''; var ea = d.ea || {}; o.o1_address = ln(ea); o.o1_city = ea.city || ''; o.o1_province = ea.state_province_code || '';\n  o.o1_postal = ea.postal_code || ''; o.o1_location = d.el || ''; o.o1_bn = d.ebn || ''; o.o1_neq = d.eneq || ''; }\nif (joint && d.t2 === 'as_named') { person_block('o2_', d.n2, d.n2m, d.n2b, d.n2s, d.n2r, d.n2a, d.n2l, d.n2sin); }\nif (d.sopt === 'as_indicated') { o.survivorship = d.snq === 'to_surviving_owner' ? 'nq_surviving' : d.snq === 'to_estate' ? 'nq_estate' : d.sq === 'to_estate' ? 'q_estate' : d.sq === 'to_surviving_owner' ? 'q_surviving' : ''; }\nreturn o;"
      },
      display_if: {
        "context.application_form": "17-8908"
      }
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_di_owner_note`,
      type: "form_note",
      value: "Disability income insurance: the owner of a personal disability income policy is the insured; the owner of a policy under a wage loss replacement plan must be an entity.",
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            "context.coverage.disability": "disability"
          }
        ]
      }
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_buysell_owner`,
      type: "radio_group",
      title: "If applying for buy/sell insurance, the owner will be:",
      options: [
        {
          value: "corporation",
          label: "Corporation"
        },
        {
          value: "cross_purchase",
          label: "Cross purchase for two partners/shareholders only"
        },
        {
          value: "trustee",
          label: "Trustee"
        }
      ],
      required: required,
      display_if: {
        $and: [
          {
            $and: [
              {
                "context.application_form": "17-8908"
              },
              {
                "context.coverage.disability": "disability"
              }
            ]
          },
          {
            [`${draft ? "draft-" : ""}policy-a8908_di_purposes.buy_sell`]: "buy_sell"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-a8908_buysell_owner` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_buysell_owner_name`,
      type: "free_text_field",
      label: "Full legal name of the entity, the partners/shareholders, or the trust (or full names of the individual trustees)",
      required: required,
      display_if: {
        $and: [
          {
            $and: [
              {
                "context.application_form": "17-8908"
              },
              {
                "context.coverage.disability": "disability"
              }
            ]
          },
          {
            [`${draft ? "draft-" : ""}policy-a8908_di_purposes.buy_sell`]: "buy_sell"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-a8908_buysell_owner_name` }] : undefined,
      editable: is_client ? true : undefined
    }
  ].filter(({ should_compile }) => should_compile || should_compile === undefined);

  removeShouldCompile(fields);
  return applyDisplayIf(fields, display_if);
};
