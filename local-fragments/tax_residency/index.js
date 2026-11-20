/**
 * Tax residency of an owner (17-8921 3.5 to 3.7, 17-8908 4.2 and 4.3 h).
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
      id: `${prefix}-tax_resident_canada`,
      type: "radio_group",
      title: "3.5 Is this owner a Canadian resident for income tax purposes?",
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
      eim: hasEim("owner_1_tax_resident_canada", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-tax_resident_canada` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-us_tax_person`,
      type: "radio_group",
      title: "3.6 Is this owner a United States citizen or a U.S. resident for U.S. tax purposes?",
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
      eim: hasEim("owner_1_us_tax_person", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-us_tax_person` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-us_tin`,
      type: "free_text_field",
      label: "U.S. taxpayer identification number (TIN)",
      required: required,
      display_if: {
        $and: [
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
            [`${prefix}-us_tax_person`]: "yes"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      should_compile: party === "owner",
      eim: hasEim("owner_1_us_tin", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-us_tin` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-other_tax_residence`,
      type: "radio_group",
      title: "3.7 Is this owner a resident for tax purposes in a country or region other than Canada or the United States?",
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
      eim: hasEim("owner_1_other_tax_residence", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-other_tax_residence` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-other_tax_jurisdictions`,
      type: "free_text_field",
      label: "Jurisdictions of residence for tax purposes",
      required: required,
      display_if: {
        $and: [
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
            [`${prefix}-other_tax_residence`]: "yes"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      should_compile: party === "owner",
      eim: hasEim("owner_1_other_tax_jurisdictions", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-other_tax_jurisdictions` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-other_tin`,
      type: "free_text_field",
      label: "Taxpayer identification number (TIN)",
      display_if: {
        $and: [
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
            [`${prefix}-other_tax_residence`]: "yes"
          }
        ]
      },
      should_compile: party === "owner",
      eim: hasEim("owner_1_other_tin", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-other_tin` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-no_tin_reason`,
      type: "radio_group",
      title: "If there is no TIN for a specific jurisdiction, check one reason:",
      options: [
        {
          value: "will_apply",
          label: "I will apply or have applied for a TIN, but have not yet received it"
        },
        {
          value: "not_issued",
          label: "My jurisdiction of tax residence does not issue TINs to its residents"
        },
        {
          value: "other",
          label: "Other reason:"
        }
      ],
      required_if: {
        [`${prefix}-other_tin`]: {
          $truthy: false
        }
      },
      display_if: {
        $and: [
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
            [`${prefix}-other_tax_residence`]: "yes"
          }
        ]
      },
      errors: {
        field_required: "Give the TIN, or a reason there isn't one"
      },
      should_compile: party === "owner",
      eim: hasEim("owner_1_no_tin_reason", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-no_tin_reason` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-no_tin_reason_other`,
      type: "free_text_field",
      label: "Other reason",
      required: required,
      display_if: {
        $and: [
          {
            $and: [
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
                [`${prefix}-other_tax_residence`]: "yes"
              }
            ]
          },
          {
            [`${prefix}-no_tin_reason`]: "other"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      should_compile: party === "owner",
      eim: hasEim("owner_1_no_tin_reason_other", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-no_tin_reason_other` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-tax_ifl`,
      type: "iframe_loader",
      src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
      height: "0px",
      input_mapping: {
        type: `${prefix}-type`,
        i_tax_resident_canada: `${draft ? "draft-" : ""}investor_1-tax_resident_canada`,
        n_tax_resident_canada: `${prefix}-tax_resident_canada`,
        i_us_tax_person: `${draft ? "draft-" : ""}investor_1-us_tax_person`,
        n_us_tax_person: `${prefix}-us_tax_person`,
        i_us_tin: `${draft ? "draft-" : ""}investor_1-us_tin`,
        n_us_tin: `${prefix}-us_tin`,
        i_other_tax_residence: `${draft ? "draft-" : ""}investor_1-other_tax_residence`,
        n_other_tax_residence: `${prefix}-other_tax_residence`,
        i_other_tax_jurisdictions: `${draft ? "draft-" : ""}investor_1-other_tax_jurisdictions`,
        n_other_tax_jurisdictions: `${prefix}-other_tax_jurisdictions`,
        i_other_tin: `${draft ? "draft-" : ""}investor_1-other_tin`,
        n_other_tin: `${prefix}-other_tin`,
        i_no_tin_reason: `${draft ? "draft-" : ""}investor_1-no_tin_reason`,
        n_no_tin_reason: `${prefix}-no_tin_reason`,
        i_no_tin_reason_other: `${draft ? "draft-" : ""}investor_1-no_tin_reason_other`,
        n_no_tin_reason_other: `${prefix}-no_tin_reason_other`
      },
      meta_data: {
        onRegistered: "inputData = inputData || {}; var t = inputData.type; var keys = [\"tax_resident_canada\", \"us_tax_person\", \"us_tin\", \"other_tax_residence\", \"other_tax_jurisdictions\", \"other_tin\", \"no_tin_reason\", \"no_tin_reason_other\"]; var out = {}; var src = t === 'same_as_insured' ? 'i_' : (t === 'as_named' ? 'n_' : null); if (!src) { return {}; } keys.forEach(function (k) { var v = inputData[src + k]; if (v !== undefined && v !== null && v !== '') { out[k] = v; } }); return out;",
        onUpdated: "inputData = inputData || {}; var t = inputData.type; var keys = [\"tax_resident_canada\", \"us_tax_person\", \"us_tin\", \"other_tax_residence\", \"other_tax_jurisdictions\", \"other_tin\", \"no_tin_reason\", \"no_tin_reason_other\"]; var out = {}; var src = t === 'same_as_insured' ? 'i_' : (t === 'as_named' ? 'n_' : null); if (!src) { return {}; } keys.forEach(function (k) { var v = inputData[src + k]; if (v !== undefined && v !== null && v !== '') { out[k] = v; } }); return out;"
      },
      should_compile: party === "owner"
    },
    {
      id: `${prefix}-tax_resident_canada`,
      type: "radio_group",
      title: "3.5 Is this owner a Canadian resident for income tax purposes?",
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
      eim: hasEim("owner_2_tax_resident_canada", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-tax_resident_canada` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-us_tax_person`,
      type: "radio_group",
      title: "3.6 Is this owner a United States citizen or a U.S. resident for U.S. tax purposes?",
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
      eim: hasEim("owner_2_us_tax_person", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-us_tax_person` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-us_tin`,
      type: "free_text_field",
      label: "U.S. taxpayer identification number (TIN)",
      required: required,
      display_if: {
        $and: [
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
                [`${prefix}-type`]: "as_named"
              }
            ]
          },
          {
            [`${prefix}-us_tax_person`]: "yes"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      should_compile: party === "joint_owner",
      eim: hasEim("owner_2_us_tin", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-us_tin` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-other_tax_residence`,
      type: "radio_group",
      title: "3.7 Is this owner a resident for tax purposes in a country or region other than Canada or the United States?",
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
      eim: hasEim("owner_2_other_tax_residence", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-other_tax_residence` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-other_tax_jurisdictions`,
      type: "free_text_field",
      label: "Jurisdictions of residence for tax purposes",
      required: required,
      display_if: {
        $and: [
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
                [`${prefix}-type`]: "as_named"
              }
            ]
          },
          {
            [`${prefix}-other_tax_residence`]: "yes"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      should_compile: party === "joint_owner",
      eim: hasEim("owner_2_other_tax_jurisdictions", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-other_tax_jurisdictions` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-other_tin`,
      type: "free_text_field",
      label: "Taxpayer identification number (TIN)",
      display_if: {
        $and: [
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
                [`${prefix}-type`]: "as_named"
              }
            ]
          },
          {
            [`${prefix}-other_tax_residence`]: "yes"
          }
        ]
      },
      should_compile: party === "joint_owner",
      eim: hasEim("owner_2_other_tin", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-other_tin` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-no_tin_reason`,
      type: "radio_group",
      title: "If there is no TIN for a specific jurisdiction, check one reason:",
      options: [
        {
          value: "will_apply",
          label: "I will apply or have applied for a TIN, but have not yet received it"
        },
        {
          value: "not_issued",
          label: "My jurisdiction of tax residence does not issue TINs to its residents"
        },
        {
          value: "other",
          label: "Other reason:"
        }
      ],
      required_if: {
        [`${prefix}-other_tin`]: {
          $truthy: false
        }
      },
      display_if: {
        $and: [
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
                [`${prefix}-type`]: "as_named"
              }
            ]
          },
          {
            [`${prefix}-other_tax_residence`]: "yes"
          }
        ]
      },
      errors: {
        field_required: "Give the TIN, or a reason there isn't one"
      },
      should_compile: party === "joint_owner",
      eim: hasEim("owner_2_no_tin_reason", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-no_tin_reason` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-no_tin_reason_other`,
      type: "free_text_field",
      label: "Other reason",
      required: required,
      display_if: {
        $and: [
          {
            $and: [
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
                    [`${prefix}-type`]: "as_named"
                  }
                ]
              },
              {
                [`${prefix}-other_tax_residence`]: "yes"
              }
            ]
          },
          {
            [`${prefix}-no_tin_reason`]: "other"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      should_compile: party === "joint_owner",
      eim: hasEim("owner_2_no_tin_reason_other", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-no_tin_reason_other` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-tax_ifl`,
      type: "iframe_loader",
      src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
      height: "0px",
      input_mapping: {
        type: `${prefix}-type`,
        gate: `${draft ? "draft-" : ""}policy-joint_owner`,
        i_tax_resident_canada: `${draft ? "draft-" : ""}investor_2-tax_resident_canada`,
        n_tax_resident_canada: `${prefix}-tax_resident_canada`,
        i_us_tax_person: `${draft ? "draft-" : ""}investor_2-us_tax_person`,
        n_us_tax_person: `${prefix}-us_tax_person`,
        i_us_tin: `${draft ? "draft-" : ""}investor_2-us_tin`,
        n_us_tin: `${prefix}-us_tin`,
        i_other_tax_residence: `${draft ? "draft-" : ""}investor_2-other_tax_residence`,
        n_other_tax_residence: `${prefix}-other_tax_residence`,
        i_other_tax_jurisdictions: `${draft ? "draft-" : ""}investor_2-other_tax_jurisdictions`,
        n_other_tax_jurisdictions: `${prefix}-other_tax_jurisdictions`,
        i_other_tin: `${draft ? "draft-" : ""}investor_2-other_tin`,
        n_other_tin: `${prefix}-other_tin`,
        i_no_tin_reason: `${draft ? "draft-" : ""}investor_2-no_tin_reason`,
        n_no_tin_reason: `${prefix}-no_tin_reason`,
        i_no_tin_reason_other: `${draft ? "draft-" : ""}investor_2-no_tin_reason_other`,
        n_no_tin_reason_other: `${prefix}-no_tin_reason_other`
      },
      meta_data: {
        onRegistered: "inputData = inputData || {}; var t = inputData.type; if (inputData.gate !== 'yes') { return {}; } var keys = [\"tax_resident_canada\", \"us_tax_person\", \"us_tin\", \"other_tax_residence\", \"other_tax_jurisdictions\", \"other_tin\", \"no_tin_reason\", \"no_tin_reason_other\"]; var out = {}; var src = t === 'same_as_joint_insured' ? 'i_' : (t === 'as_named' ? 'n_' : null); if (!src) { return {}; } keys.forEach(function (k) { var v = inputData[src + k]; if (v !== undefined && v !== null && v !== '') { out[k] = v; } }); return out;",
        onUpdated: "inputData = inputData || {}; var t = inputData.type; if (inputData.gate !== 'yes') { return {}; } var keys = [\"tax_resident_canada\", \"us_tax_person\", \"us_tin\", \"other_tax_residence\", \"other_tax_jurisdictions\", \"other_tin\", \"no_tin_reason\", \"no_tin_reason_other\"]; var out = {}; var src = t === 'same_as_joint_insured' ? 'i_' : (t === 'as_named' ? 'n_' : null); if (!src) { return {}; } keys.forEach(function (k) { var v = inputData[src + k]; if (v !== undefined && v !== null && v !== '') { out[k] = v; } }); return out;"
      },
      should_compile: party === "joint_owner"
    }
  ].filter(({ should_compile }) => should_compile || should_compile === undefined);

  removeShouldCompile(fields);
  return applyDisplayIf(fields, display_if);
};
