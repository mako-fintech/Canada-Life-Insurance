/**
 * Who is insured for the waiver of premium or payment benefit.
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
      id: `${draft ? "draft-" : ""}policy-waiver_insured`,
      type: "radio_group",
      title: "2.16 Who will be insured for waiver of premium or automatic payment benefit? This person cannot be insured under the base policy and must be the person paying the premiums.",
      options: [
        {
          value: "first_owner",
          label: "The first owner, skip to section 3",
          display_if: {
            $or: [
              {
                $and: [
                  {
                    [`${draft ? "draft-" : ""}owner-type`]: "as_named"
                  },
                  {
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-joint_owner`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}joint_owner-type`]: "as_named"
                      }
                    ]
                  }
                ]
              },
              {
                $and: [
                  {
                    [`${draft ? "draft-" : ""}owner-type`]: "as_named"
                  },
                  {
                    $not: {
                      $and: [
                        {
                          [`${draft ? "draft-" : ""}policy-joint_owner`]: "yes"
                        },
                        {
                          [`${draft ? "draft-" : ""}joint_owner-type`]: "as_named"
                        }
                      ]
                    }
                  }
                ]
              }
            ]
          }
        },
        {
          value: "joint_owner",
          label: "The joint owner, skip to section 3",
          display_if: {
            $or: [
              {
                $and: [
                  {
                    [`${draft ? "draft-" : ""}owner-type`]: "as_named"
                  },
                  {
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-joint_owner`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}joint_owner-type`]: "as_named"
                      }
                    ]
                  }
                ]
              },
              {
                $and: [
                  {
                    $not: {
                      [`${draft ? "draft-" : ""}owner-type`]: "as_named"
                    }
                  },
                  {
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-joint_owner`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}joint_owner-type`]: "as_named"
                      }
                    ]
                  }
                ]
              }
            ]
          }
        },
        {
          value: "named_person",
          label: "The person named below"
        },
        {
          value: "none",
          label: "No one: the waiver of premium or automatic payment benefit isn’t being applied for"
        }
      ],
      required: required,
      display_if: {
        $or: [
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}owner-type`]: "as_named"
              },
              {
                $and: [
                  {
                    [`${draft ? "draft-" : ""}policy-joint_owner`]: "yes"
                  },
                  {
                    [`${draft ? "draft-" : ""}joint_owner-type`]: "as_named"
                  }
                ]
              }
            ]
          },
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}owner-type`]: "as_named"
              },
              {
                $not: {
                  $and: [
                    {
                      [`${draft ? "draft-" : ""}policy-joint_owner`]: "yes"
                    },
                    {
                      [`${draft ? "draft-" : ""}joint_owner-type`]: "as_named"
                    }
                  ]
                }
              }
            ]
          },
          {
            $and: [
              {
                $not: {
                  [`${draft ? "draft-" : ""}owner-type`]: "as_named"
                }
              },
              {
                $and: [
                  {
                    [`${draft ? "draft-" : ""}policy-joint_owner`]: "yes"
                  },
                  {
                    [`${draft ? "draft-" : ""}joint_owner-type`]: "as_named"
                  }
                ]
              }
            ]
          },
          {
            $and: [
              {
                $not: {
                  [`${draft ? "draft-" : ""}owner-type`]: "as_named"
                }
              },
              {
                $not: {
                  $and: [
                    {
                      [`${draft ? "draft-" : ""}policy-joint_owner`]: "yes"
                    },
                    {
                      [`${draft ? "draft-" : ""}joint_owner-type`]: "as_named"
                    }
                  ]
                }
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-waiver_insured` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}waiver_payor-email`,
      type: "free_text_field",
      label: "Email address (needed to send them the application to sign)",
      validation: "email",
      required: required,
      display_if: {
        [`${draft ? "draft-" : ""}policy-waiver_insured`]: "named_person"
      },
      errors: {
        invalid_value: "Enter a valid value",
        field_required: "Required"
      },
      eim: hasEim("waiver_person_email", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-waiver_payor-email` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_waiver_evidence`,
      type: "radio_group",
      title: "Full underwriting evidence on the automatic payment benefit person is completed:",
      options: [
        {
          value: "under_second_insured",
          label: "Under second insured"
        },
        {
          value: "form_17_8911",
          label: "On form 17-8911"
        }
      ],
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${draft ? "draft-" : ""}policy-waiver_insured`]: "named_person"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-a8908_waiver_evidence` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_waiver_evidence_id`,
      type: "free_text_field",
      label: "Underwriting evidence ID number (CU–)",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${draft ? "draft-" : ""}policy-waiver_insured`]: "named_person"
          },
          {
            [`${draft ? "draft-" : ""}policy-a8908_waiver_evidence`]: "form_17_8911"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 36,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-a8908_waiver_evidence_id` }] : undefined,
      editable: is_client ? true : undefined
    }
  ].filter(({ should_compile }) => should_compile || should_compile === undefined);

  removeShouldCompile(fields);
  return applyDisplayIf(fields, display_if);
};
