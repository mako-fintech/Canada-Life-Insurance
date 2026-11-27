/**
 * Owner identification (17-8921 10.x, 17-8908 4.6).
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
      id: `${prefix}-ownerid_heading`,
      type: "form_paragraph",
      value: "First owner",
      style: "background: #D5E8F9; padding: 8px; border-radius: 4px; border-left: 3px solid #2D8DE2; margin-bottom: 12px; display: inline-block; font-weight: bold; font-size: 14px;",
      display_if: {
        $and: [
          {
            [`${draft ? "draft-" : ""}policy-owner_kind`]: "person"
          },
          {
            $or: [
              {
                $or: [
                  {
                    "context.application_form": {
                      $ne: "17-8908"
                    }
                  },
                  {
                    [`${prefix}-type`]: "as_named"
                  }
                ]
              },
              {
                $or: [
                  {
                    "context.policy-plan_type": {
                      $in: [
                        "universal_life",
                        "my_par_gift"
                      ]
                    }
                  },
                  {
                    "context.application_form": {
                      $ne: "17-8908"
                    }
                  }
                ]
              }
            ]
          }
        ]
      },
      should_compile: party === "owner"
    },
    {
      id: `${prefix}-id_type`,
      type: "radio_group",
      title: "First owner: check the type of ID shown",
      options: [
        {
          value: "drivers_licence",
          label: "Driver’s licence"
        },
        {
          value: "passport",
          label: "Passport"
        },
        {
          value: "other",
          label: "Other (excluding health insurance cards), specify which:"
        }
      ],
      required: required,
      display_if: {
        $and: [
          {
            [`${draft ? "draft-" : ""}policy-owner_kind`]: "person"
          },
          {
            $or: [
              {
                "context.policy-plan_type": {
                  $in: [
                    "universal_life",
                    "my_par_gift"
                  ]
                }
              },
              {
                "context.application_form": {
                  $ne: "17-8908"
                }
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      should_compile: party === "owner",
      eim: hasEim("owner_1_id_type", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-id_type` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-id_type_other`,
      type: "free_text_field",
      label: "Other ID (specify which)",
      required: required,
      display_if: {
        $and: [
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-owner_kind`]: "person"
              },
              {
                [`${prefix}-id_type`]: "other"
              }
            ]
          },
          {
            $or: [
              {
                "context.policy-plan_type": {
                  $in: [
                    "universal_life",
                    "my_par_gift"
                  ]
                }
              },
              {
                "context.application_form": {
                  $ne: "17-8908"
                }
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 49,
      should_compile: party === "owner",
      eim: hasEim("owner_1_id_type_other", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-id_type_other` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-id_number`,
      type: "free_text_field",
      label: "Document number",
      required: required,
      display_if: {
        $and: [
          {
            [`${draft ? "draft-" : ""}policy-owner_kind`]: "person"
          },
          {
            $or: [
              {
                "context.policy-plan_type": {
                  $in: [
                    "universal_life",
                    "my_par_gift"
                  ]
                }
              },
              {
                "context.application_form": {
                  $ne: "17-8908"
                }
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 33,
      should_compile: party === "owner",
      eim: hasEim("owner_1_id_number", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-id_number` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-id_jurisdiction`,
      type: "free_text_field",
      label: "Jurisdiction of issue",
      required: required,
      display_if: {
        $and: [
          {
            [`${draft ? "draft-" : ""}policy-owner_kind`]: "person"
          },
          {
            $or: [
              {
                "context.policy-plan_type": {
                  $in: [
                    "universal_life",
                    "my_par_gift"
                  ]
                }
              },
              {
                "context.application_form": {
                  $ne: "17-8908"
                }
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 33,
      should_compile: party === "owner",
      eim: hasEim("owner_1_id_jurisdiction", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-id_jurisdiction` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-id_issue_date`,
      type: "date_field",
      label: "Issue date",
      required: required,
      display_if: {
        $and: [
          {
            [`${draft ? "draft-" : ""}policy-owner_kind`]: "person"
          },
          {
            $or: [
              {
                "context.policy-plan_type": {
                  $in: [
                    "universal_life",
                    "my_par_gift"
                  ]
                }
              },
              {
                "context.application_form": {
                  $ne: "17-8908"
                }
              }
            ]
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid date",
        field_required: "Required"
      },
      should_compile: party === "owner",
      eim: hasEim("owner_1_id_issue_date", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-id_issue_date` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-id_expiry_date`,
      type: "date_field",
      label: "Expiry date",
      required: required,
      display_if: {
        $and: [
          {
            [`${draft ? "draft-" : ""}policy-owner_kind`]: "person"
          },
          {
            $or: [
              {
                "context.policy-plan_type": {
                  $in: [
                    "universal_life",
                    "my_par_gift"
                  ]
                }
              },
              {
                "context.application_form": {
                  $ne: "17-8908"
                }
              }
            ]
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid date",
        field_required: "Required"
      },
      should_compile: party === "owner",
      eim: hasEim("owner_1_id_expiry_date", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-id_expiry_date` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-ownerid_heading`,
      type: "form_paragraph",
      value: "Joint owner",
      style: "background: #D5E8F9; padding: 8px; border-radius: 4px; border-left: 3px solid #2D8DE2; margin-bottom: 12px; display: inline-block; font-weight: bold; font-size: 14px;",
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
            $or: [
              {
                $or: [
                  {
                    "context.application_form": {
                      $ne: "17-8908"
                    }
                  },
                  {
                    [`${prefix}-type`]: "as_named"
                  }
                ]
              },
              {
                $or: [
                  {
                    "context.policy-plan_type": {
                      $in: [
                        "universal_life",
                        "my_par_gift"
                      ]
                    }
                  },
                  {
                    "context.application_form": {
                      $ne: "17-8908"
                    }
                  }
                ]
              }
            ]
          }
        ]
      },
      should_compile: party === "joint_owner"
    },
    {
      id: `${prefix}-id_type`,
      type: "radio_group",
      title: "Joint owner: check the type of ID shown",
      options: [
        {
          value: "drivers_licence",
          label: "Driver’s licence"
        },
        {
          value: "passport",
          label: "Passport"
        },
        {
          value: "other",
          label: "Other (excluding health insurance cards), specify which:"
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
            $or: [
              {
                "context.policy-plan_type": {
                  $in: [
                    "universal_life",
                    "my_par_gift"
                  ]
                }
              },
              {
                "context.application_form": {
                  $ne: "17-8908"
                }
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      should_compile: party === "joint_owner",
      eim: hasEim("owner_2_id_type", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-id_type` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-id_type_other`,
      type: "free_text_field",
      label: "Other ID (specify which)",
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
                [`${prefix}-id_type`]: "other"
              }
            ]
          },
          {
            $or: [
              {
                "context.policy-plan_type": {
                  $in: [
                    "universal_life",
                    "my_par_gift"
                  ]
                }
              },
              {
                "context.application_form": {
                  $ne: "17-8908"
                }
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 49,
      should_compile: party === "joint_owner",
      eim: hasEim("owner_2_id_type_other", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-id_type_other` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-id_number`,
      type: "free_text_field",
      label: "Document number",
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
            $or: [
              {
                "context.policy-plan_type": {
                  $in: [
                    "universal_life",
                    "my_par_gift"
                  ]
                }
              },
              {
                "context.application_form": {
                  $ne: "17-8908"
                }
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 33,
      should_compile: party === "joint_owner",
      eim: hasEim("owner_2_id_number", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-id_number` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-id_jurisdiction`,
      type: "free_text_field",
      label: "Jurisdiction of issue",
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
            $or: [
              {
                "context.policy-plan_type": {
                  $in: [
                    "universal_life",
                    "my_par_gift"
                  ]
                }
              },
              {
                "context.application_form": {
                  $ne: "17-8908"
                }
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 33,
      should_compile: party === "joint_owner",
      eim: hasEim("owner_2_id_jurisdiction", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-id_jurisdiction` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-id_issue_date`,
      type: "date_field",
      label: "Issue date",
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
            $or: [
              {
                "context.policy-plan_type": {
                  $in: [
                    "universal_life",
                    "my_par_gift"
                  ]
                }
              },
              {
                "context.application_form": {
                  $ne: "17-8908"
                }
              }
            ]
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid date",
        field_required: "Required"
      },
      should_compile: party === "joint_owner",
      eim: hasEim("owner_2_id_issue_date", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-id_issue_date` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-id_expiry_date`,
      type: "date_field",
      label: "Expiry date",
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
            $or: [
              {
                "context.policy-plan_type": {
                  $in: [
                    "universal_life",
                    "my_par_gift"
                  ]
                }
              },
              {
                "context.application_form": {
                  $ne: "17-8908"
                }
              }
            ]
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid date",
        field_required: "Required"
      },
      should_compile: party === "joint_owner",
      eim: hasEim("owner_2_id_expiry_date", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-id_expiry_date` }] : undefined,
      editable: is_client ? true : undefined
    }
  ].filter(({ should_compile }) => should_compile || should_compile === undefined);

  removeShouldCompile(fields);
  return applyDisplayIf(fields, display_if);
};
