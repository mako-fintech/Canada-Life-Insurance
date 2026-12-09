/**
 * Children: the rider and critical illness children and their coverage.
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
      id: `${draft ? "draft-" : ""}policy-children_heading`,
      type: "form_paragraph",
      value: "Children to be insured, covered under a child’s term life insurance rider. A child must be age 17 or under and at least 15 days old when we issue the rider.",
      display_if: {
        "context.application_form": "17-8921"
      }
    },
    {
      id: `${draft ? "draft-" : ""}policy-children_added`,
      type: "radio_group",
      title: "Are any children to be insured under a child’s term life insurance rider?",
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
      eim: hasEim("children_added", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-children_added` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-children_count`,
      type: "dropdown",
      label: "How many children?",
      options: [
        {
          value: "1",
          label: "1"
        },
        {
          value: "2",
          label: "2"
        },
        {
          value: "3",
          label: "3"
        },
        {
          value: "4",
          label: "4"
        }
      ],
      required: required,
      display_if: {
        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
      },
      errors: {
        field_required: "Required"
      },
      eim: hasEim("children_count", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-children_count` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-children_coverage_note`,
      type: "form_note",
      value: "This applies to child coverage of $250,000 or less. For more, the child completes additional sections of the application, which this workflow doesn’t support yet.",
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
          }
        ]
      }
    },
    {
      id: `${draft ? "draft-" : ""}investor_1-parent_of_children`,
      type: "radio_group",
      title: "Is the first insured the parent or guardian of the children being insured? To answer questions in this application, you must have sufficient knowledge of the child.",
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-investor_1-parent_of_children` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}investor_1-relationship_to_children`,
      type: "free_text_field",
      label: "If no, state the relationship to the children",
      required: required,
      display_if: {
        $and: [
          {
            [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
          },
          {
            [`${draft ? "draft-" : ""}investor_1-parent_of_children`]: "no"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 84,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-investor_1-relationship_to_children` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-parent_signing`,
      type: "radio_group",
      title: "Is a parent or legal guardian of these children signing this application as an insured or an owner?",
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-parent_signing` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-parent_name`,
      type: "name_field",
      title: "Name of the parent or legal guardian who will sign",
      label: {
        first_name: "First name",
        last_name: "Last name"
      },
      required: required,
      display_if: {
        $and: [
          {
            [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
          },
          {
            [`${draft ? "draft-" : ""}policy-parent_signing`]: "no"
          }
        ]
      },
      errors: {
        first_name_required: "Required",
        last_name_required: "Required",
        field_required: "Required"
      },
      eim: hasEim("parent_name", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-parent_name` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}parent-email`,
      type: "free_text_field",
      label: "Their email address (they receive the application to sign)",
      validation: "email",
      required: required,
      display_if: {
        $and: [
          {
            [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
          },
          {
            [`${draft ? "draft-" : ""}policy-parent_signing`]: "no"
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid value",
        field_required: "Required"
      },
      eim: hasEim("parent_email", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-parent-email` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_1-heading`,
      type: "form_paragraph",
      value: "Child 1",
      style: "background: #D5E8F9; padding: 8px; border-radius: 4px; border-left: 3px solid #2D8DE2; margin-bottom: 12px; display: inline-block; font-weight: bold; font-size: 14px;",
      display_if: {
        $and: [
          {
            [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
          },
          {
            [`${draft ? "draft-" : ""}policy-children_count`]: {
              $in: [
                "1",
                "2",
                "3",
                "4"
              ]
            }
          }
        ]
      }
    },
    {
      id: `${draft ? "draft-" : ""}child_1-name`,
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
            [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
          },
          {
            [`${draft ? "draft-" : ""}policy-children_count`]: {
              $in: [
                "1",
                "2",
                "3",
                "4"
              ]
            }
          }
        ]
      },
      errors: {
        first_name_required: "Required",
        last_name_required: "Required",
        field_required: "Required"
      },
      eim: hasEim("child_1_name", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_1-name` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_1-middle_name`,
      type: "free_text_field",
      label: "Middle name",
      display_if: {
        $and: [
          {
            [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
          },
          {
            [`${draft ? "draft-" : ""}policy-children_count`]: {
              $in: [
                "1",
                "2",
                "3",
                "4"
              ]
            }
          }
        ]
      },
      max_length: 29,
      eim: hasEim("child_1_middle_name", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_1-middle_name` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_1-birthdate`,
      type: "date_field",
      label: "Date of birth",
      validation: {
        age_gte: 0,
        age_lte: 17
      },
      required: required,
      display_if: {
        $and: [
          {
            [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
          },
          {
            [`${draft ? "draft-" : ""}policy-children_count`]: {
              $in: [
                "1",
                "2",
                "3",
                "4"
              ]
            }
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid date",
        field_required: "Required"
      },
      eim: hasEim("child_1_birthdate", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_1-birthdate` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_1-sex`,
      type: "radio_group",
      title: "Gender",
      options: [
        {
          value: "male",
          label: "Male"
        },
        {
          value: "female",
          label: "Female"
        }
      ],
      required: required,
      display_if: {
        $and: [
          {
            [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
          },
          {
            [`${draft ? "draft-" : ""}policy-children_count`]: {
              $in: [
                "1",
                "2",
                "3",
                "4"
              ]
            }
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      eim: hasEim("child_1_sex", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_1-sex` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_1-relationship`,
      type: "free_text_field",
      label: "Relationship to the first insured person",
      required: required,
      display_if: {
        $and: [
          {
            [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
          },
          {
            [`${draft ? "draft-" : ""}policy-children_count`]: {
              $in: [
                "1",
                "2",
                "3",
                "4"
              ]
            }
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 35,
      eim: hasEim("child_1_relationship", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_1-relationship` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_1-age_ifl`,
      type: "iframe_loader",
      src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
      height: "0px",
      input_mapping: {
        birthdate: `${draft ? "draft-" : ""}child_1-birthdate`
      },
      meta_data: {
        onRegistered: "inputData = inputData || {}; var b = inputData.birthdate; if (!b) { return null; } var p = String(b).split('-'); if (p.length !== 3) { return null; } var now = new Date(); var age = now.getFullYear() - parseInt(p[0], 10); var m = now.getMonth() + 1 - parseInt(p[1], 10); if (m < 0 || (m === 0 && now.getDate() < parseInt(p[2], 10))) { age = age - 1; } return age;",
        onUpdated: "inputData = inputData || {}; var b = inputData.birthdate; if (!b) { return null; } var p = String(b).split('-'); if (p.length !== 3) { return null; } var now = new Date(); var age = now.getFullYear() - parseInt(p[0], 10); var m = now.getMonth() + 1 - parseInt(p[1], 10); if (m < 0 || (m === 0 && now.getDate() < parseInt(p[2], 10))) { age = age - 1; } return age;"
      },
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
              },
              {
                [`${draft ? "draft-" : ""}policy-children_count`]: {
                  $in: [
                    "1",
                    "2",
                    "3",
                    "4"
                  ]
                }
              }
            ]
          }
        ]
      }
    },
    {
      id: `${draft ? "draft-" : ""}child_1-a8908_jurisdictions`,
      type: "free_text_field",
      label: "Province or state, and country of residence and birth",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
              },
              {
                [`${draft ? "draft-" : ""}policy-children_count`]: {
                  $in: [
                    "1",
                    "2",
                    "3",
                    "4"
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_1-a8908_jurisdictions` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_1-a8908_term_rider`,
      type: "radio_group",
      title: "Include this child under the child term life insurance rider?",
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
            $and: [
              {
                $and: [
                  {
                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                  },
                  {
                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                      $in: [
                        "1",
                        "2",
                        "3",
                        "4"
                      ]
                    }
                  }
                ]
              },
              {
                "context.coverage.life": "life"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      eim: hasEim("child_1_a8908_term_rider", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_1-a8908_term_rider` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_1-a8908_ci`,
      type: "radio_group",
      title: "Apply for critical illness insurance on this child?",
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
            $and: [
              {
                $and: [
                  {
                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                  },
                  {
                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                      $in: [
                        "1",
                        "2",
                        "3",
                        "4"
                      ]
                    }
                  }
                ]
              },
              {
                "context.coverage.critical_illness": "critical_illness"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_1-a8908_ci` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_1-a8908_ci_amount`,
      type: "radio_group",
      title: "Child critical illness coverage amount",
      options: [
        {
          value: "25k_or_less",
          label: "$25,000 or less"
        },
        {
          value: "over_25k",
          label: "Over $25,000"
        }
      ],
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                $and: [
                  {
                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                  },
                  {
                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                      $in: [
                        "1",
                        "2",
                        "3",
                        "4"
                      ]
                    }
                  }
                ]
              },
              {
                [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_1-a8908_ci_amount` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_1-a8908_coverage_validator`,
      type: "iframe_loader",
      src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
      height: "0px",
      input_mapping: {
        rider: `${draft ? "draft-" : ""}child_1-a8908_term_rider`,
        ci: `${draft ? "draft-" : ""}child_1-a8908_ci`
      },
      meta_data: {
        onRegistered: "inputData = inputData || {}; return inputData.rider === 'yes' || inputData.ci === 'yes';",
        onUpdated: "inputData = inputData || {}; return inputData.rider === 'yes' || inputData.ci === 'yes';"
      },
      required: required,
      errors: {
        field_required: "Each child must be included under the term rider or applied for critical illness insurance."
      },
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
              },
              {
                [`${draft ? "draft-" : ""}policy-children_count`]: {
                  $in: [
                    "1",
                    "2",
                    "3",
                    "4"
                  ]
                }
              }
            ]
          }
        ]
      }
    },
    {
      id: `${draft ? "draft-" : ""}child_1-a8908_lives_with_owner`,
      type: "radio_group",
      title: "Does the child live with the owner of the child policy?",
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
            $and: [
              {
                $and: [
                  {
                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                  },
                  {
                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                      $in: [
                        "1",
                        "2",
                        "3",
                        "4"
                      ]
                    }
                  }
                ]
              },
              {
                [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_1-a8908_lives_with_owner` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_1-a8908_lives_with_owner_name`,
      type: "free_text_field",
      label: "Name of the individual the child lives with",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                $and: [
                  {
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: [
                            "1",
                            "2",
                            "3",
                            "4"
                          ]
                        }
                      }
                    ]
                  },
                  {
                    [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
                  }
                ]
              },
              {
                [`${draft ? "draft-" : ""}child_1-a8908_lives_with_owner`]: "no"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 84,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_1-a8908_lives_with_owner_name` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_1-a8908_lives_with_owner_address`,
      type: "address_field",
      title: "Their address",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                $and: [
                  {
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: [
                            "1",
                            "2",
                            "3",
                            "4"
                          ]
                        }
                      }
                    ]
                  },
                  {
                    [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
                  }
                ]
              },
              {
                [`${draft ? "draft-" : ""}child_1-a8908_lives_with_owner`]: "no"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_1-a8908_lives_with_owner_address` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_1-a8908_lives_with_owner_address_line`,
      type: "iframe_loader",
      src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
      height: "0px",
      input_mapping: {
        address: `${draft ? "draft-" : ""}child_1-a8908_lives_with_owner_address`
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
            $and: [
              {
                $and: [
                  {
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: [
                            "1",
                            "2",
                            "3",
                            "4"
                          ]
                        }
                      }
                    ]
                  },
                  {
                    [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
                  }
                ]
              },
              {
                [`${draft ? "draft-" : ""}child_1-a8908_lives_with_owner`]: "no"
              }
            ]
          }
        ]
      }
    },
    {
      id: `${draft ? "draft-" : ""}child_1-a8908_lives_with_owner_relationship`,
      type: "free_text_field",
      label: "Their relationship to the child",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                $and: [
                  {
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: [
                            "1",
                            "2",
                            "3",
                            "4"
                          ]
                        }
                      }
                    ]
                  },
                  {
                    [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
                  }
                ]
              },
              {
                [`${draft ? "draft-" : ""}child_1-a8908_lives_with_owner`]: "no"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 41,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_1-a8908_lives_with_owner_relationship` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_1-birth_country`,
      type: "free_text_field",
      label: "Country where the child was born",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
              },
              {
                [`${draft ? "draft-" : ""}policy-children_count`]: {
                  $in: [
                    "1",
                    "2",
                    "3",
                    "4"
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
      max_length: 35,
      eim: hasEim("child_1_birth_country", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_1-birth_country` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_1-residence`,
      type: "free_text_field",
      label: "Province or country where the child lives",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
              },
              {
                [`${draft ? "draft-" : ""}policy-children_count`]: {
                  $in: [
                    "1",
                    "2",
                    "3",
                    "4"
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
      max_length: 35,
      eim: hasEim("child_1_residence", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_1-residence` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_1-provider_kind`,
      type: "radio_group",
      title: "Is the child’s regular healthcare provider a person or a clinic?",
      options: [
        {
          value: "person",
          label: "A healthcare provider (person)"
        },
        {
          value: "clinic",
          label: "A clinic"
        }
      ],
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
              },
              {
                [`${draft ? "draft-" : ""}policy-children_count`]: {
                  $in: [
                    "1",
                    "2",
                    "3",
                    "4"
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_1-provider_kind` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_1-provider_person_name`,
      type: "name_field",
      title: "Name of regular healthcare provider",
      label: {
        first_name: "First name",
        last_name: "Last name"
      },
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                $and: [
                  {
                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                  },
                  {
                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                      $in: [
                        "1",
                        "2",
                        "3",
                        "4"
                      ]
                    }
                  }
                ]
              },
              {
                [`${draft ? "draft-" : ""}child_1-provider_kind`]: "person"
              }
            ]
          }
        ]
      },
      errors: {
        first_name_required: "Required",
        last_name_required: "Required",
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_1-provider_person_name` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_1-provider_clinic_name`,
      type: "free_text_field",
      label: "Name of the clinic the child visits",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                $and: [
                  {
                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                  },
                  {
                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                      $in: [
                        "1",
                        "2",
                        "3",
                        "4"
                      ]
                    }
                  }
                ]
              },
              {
                [`${draft ? "draft-" : ""}child_1-provider_kind`]: "clinic"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_1-provider_clinic_name` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_1-provider_type`,
      type: "radio_group",
      title: "Type of healthcare provider:",
      options: [
        {
          value: "physician",
          label: "Physician"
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
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
              },
              {
                [`${draft ? "draft-" : ""}policy-children_count`]: {
                  $in: [
                    "1",
                    "2",
                    "3",
                    "4"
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_1-provider_type` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_1-provider_type_other`,
      type: "free_text_field",
      label: "Other type (specify)",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                $and: [
                  {
                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                  },
                  {
                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                      $in: [
                        "1",
                        "2",
                        "3",
                        "4"
                      ]
                    }
                  }
                ]
              },
              {
                [`${draft ? "draft-" : ""}child_1-provider_type`]: "other"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 49,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_1-provider_type_other` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_1-provider_address`,
      type: "address_field",
      title: "Address",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
              },
              {
                [`${draft ? "draft-" : ""}policy-children_count`]: {
                  $in: [
                    "1",
                    "2",
                    "3",
                    "4"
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_1-provider_address` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_1-provider_address_line`,
      type: "iframe_loader",
      src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
      height: "0px",
      input_mapping: {
        address: `${draft ? "draft-" : ""}child_1-provider_address`
      },
      meta_data: {
        onRegistered: "inputData = inputData || {}; var a = inputData.address || {}; var num = [a.unit_number, a.building_number].filter(function (x) { return !!x; }).join('-'); var line = [num, a.street_name].filter(function (x) { return !!x; }).join(' '); return line || null;",
        onUpdated: "inputData = inputData || {}; var a = inputData.address || {}; var num = [a.unit_number, a.building_number].filter(function (x) { return !!x; }).join('-'); var line = [num, a.street_name].filter(function (x) { return !!x; }).join(' '); return line || null;"
      },
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
              },
              {
                [`${draft ? "draft-" : ""}policy-children_count`]: {
                  $in: [
                    "1",
                    "2",
                    "3",
                    "4"
                  ]
                }
              }
            ]
          }
        ]
      }
    },
    {
      id: `${draft ? "draft-" : ""}child_1-provider_phone`,
      type: "phone_field",
      label: "Phone number",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
              },
              {
                [`${draft ? "draft-" : ""}policy-children_count`]: {
                  $in: [
                    "1",
                    "2",
                    "3",
                    "4"
                  ]
                }
              }
            ]
          }
        ]
      },
      errors: {
        invalid_phone: "Enter a valid phone number",
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_1-provider_phone` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_2-heading`,
      type: "form_paragraph",
      value: "Child 2",
      style: "background: #D5E8F9; padding: 8px; border-radius: 4px; border-left: 3px solid #2D8DE2; margin-bottom: 12px; display: inline-block; font-weight: bold; font-size: 14px;",
      display_if: {
        $and: [
          {
            [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
          },
          {
            [`${draft ? "draft-" : ""}policy-children_count`]: {
              $in: [
                "2",
                "3",
                "4"
              ]
            }
          }
        ]
      }
    },
    {
      id: `${draft ? "draft-" : ""}child_2-name`,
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
            [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
          },
          {
            [`${draft ? "draft-" : ""}policy-children_count`]: {
              $in: [
                "2",
                "3",
                "4"
              ]
            }
          }
        ]
      },
      errors: {
        first_name_required: "Required",
        last_name_required: "Required",
        field_required: "Required"
      },
      eim: hasEim("child_2_name", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_2-name` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_2-middle_name`,
      type: "free_text_field",
      label: "Middle name",
      display_if: {
        $and: [
          {
            [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
          },
          {
            [`${draft ? "draft-" : ""}policy-children_count`]: {
              $in: [
                "2",
                "3",
                "4"
              ]
            }
          }
        ]
      },
      max_length: 29,
      eim: hasEim("child_2_middle_name", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_2-middle_name` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_2-birthdate`,
      type: "date_field",
      label: "Date of birth",
      validation: {
        age_gte: 0,
        age_lte: 17
      },
      required: required,
      display_if: {
        $and: [
          {
            [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
          },
          {
            [`${draft ? "draft-" : ""}policy-children_count`]: {
              $in: [
                "2",
                "3",
                "4"
              ]
            }
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid date",
        field_required: "Required"
      },
      eim: hasEim("child_2_birthdate", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_2-birthdate` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_2-sex`,
      type: "radio_group",
      title: "Gender",
      options: [
        {
          value: "male",
          label: "Male"
        },
        {
          value: "female",
          label: "Female"
        }
      ],
      required: required,
      display_if: {
        $and: [
          {
            [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
          },
          {
            [`${draft ? "draft-" : ""}policy-children_count`]: {
              $in: [
                "2",
                "3",
                "4"
              ]
            }
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      eim: hasEim("child_2_sex", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_2-sex` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_2-relationship`,
      type: "free_text_field",
      label: "Relationship to the first insured person",
      required: required,
      display_if: {
        $and: [
          {
            [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
          },
          {
            [`${draft ? "draft-" : ""}policy-children_count`]: {
              $in: [
                "2",
                "3",
                "4"
              ]
            }
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 35,
      eim: hasEim("child_2_relationship", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_2-relationship` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_2-age_ifl`,
      type: "iframe_loader",
      src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
      height: "0px",
      input_mapping: {
        birthdate: `${draft ? "draft-" : ""}child_2-birthdate`
      },
      meta_data: {
        onRegistered: "inputData = inputData || {}; var b = inputData.birthdate; if (!b) { return null; } var p = String(b).split('-'); if (p.length !== 3) { return null; } var now = new Date(); var age = now.getFullYear() - parseInt(p[0], 10); var m = now.getMonth() + 1 - parseInt(p[1], 10); if (m < 0 || (m === 0 && now.getDate() < parseInt(p[2], 10))) { age = age - 1; } return age;",
        onUpdated: "inputData = inputData || {}; var b = inputData.birthdate; if (!b) { return null; } var p = String(b).split('-'); if (p.length !== 3) { return null; } var now = new Date(); var age = now.getFullYear() - parseInt(p[0], 10); var m = now.getMonth() + 1 - parseInt(p[1], 10); if (m < 0 || (m === 0 && now.getDate() < parseInt(p[2], 10))) { age = age - 1; } return age;"
      },
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
              },
              {
                [`${draft ? "draft-" : ""}policy-children_count`]: {
                  $in: [
                    "2",
                    "3",
                    "4"
                  ]
                }
              }
            ]
          }
        ]
      }
    },
    {
      id: `${draft ? "draft-" : ""}child_2-a8908_jurisdictions`,
      type: "free_text_field",
      label: "Province or state, and country of residence and birth",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
              },
              {
                [`${draft ? "draft-" : ""}policy-children_count`]: {
                  $in: [
                    "2",
                    "3",
                    "4"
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_2-a8908_jurisdictions` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_2-a8908_term_rider`,
      type: "radio_group",
      title: "Include this child under the child term life insurance rider?",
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
            $and: [
              {
                $and: [
                  {
                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                  },
                  {
                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                      $in: [
                        "2",
                        "3",
                        "4"
                      ]
                    }
                  }
                ]
              },
              {
                "context.coverage.life": "life"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      eim: hasEim("child_2_a8908_term_rider", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_2-a8908_term_rider` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_2-a8908_ci`,
      type: "radio_group",
      title: "Apply for critical illness insurance on this child?",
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
            $and: [
              {
                $and: [
                  {
                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                  },
                  {
                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                      $in: [
                        "2",
                        "3",
                        "4"
                      ]
                    }
                  }
                ]
              },
              {
                "context.coverage.critical_illness": "critical_illness"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_2-a8908_ci` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_2-a8908_ci_amount`,
      type: "radio_group",
      title: "Child critical illness coverage amount",
      options: [
        {
          value: "25k_or_less",
          label: "$25,000 or less"
        },
        {
          value: "over_25k",
          label: "Over $25,000"
        }
      ],
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                $and: [
                  {
                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                  },
                  {
                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                      $in: [
                        "2",
                        "3",
                        "4"
                      ]
                    }
                  }
                ]
              },
              {
                [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_2-a8908_ci_amount` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_2-a8908_coverage_validator`,
      type: "iframe_loader",
      src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
      height: "0px",
      input_mapping: {
        rider: `${draft ? "draft-" : ""}child_2-a8908_term_rider`,
        ci: `${draft ? "draft-" : ""}child_2-a8908_ci`
      },
      meta_data: {
        onRegistered: "inputData = inputData || {}; return inputData.rider === 'yes' || inputData.ci === 'yes';",
        onUpdated: "inputData = inputData || {}; return inputData.rider === 'yes' || inputData.ci === 'yes';"
      },
      required: required,
      errors: {
        field_required: "Each child must be included under the term rider or applied for critical illness insurance."
      },
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
              },
              {
                [`${draft ? "draft-" : ""}policy-children_count`]: {
                  $in: [
                    "2",
                    "3",
                    "4"
                  ]
                }
              }
            ]
          }
        ]
      }
    },
    {
      id: `${draft ? "draft-" : ""}child_2-a8908_lives_with_owner`,
      type: "radio_group",
      title: "Does the child live with the owner of the child policy?",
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
            $and: [
              {
                $and: [
                  {
                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                  },
                  {
                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                      $in: [
                        "2",
                        "3",
                        "4"
                      ]
                    }
                  }
                ]
              },
              {
                [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_2-a8908_lives_with_owner` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_2-a8908_lives_with_owner_name`,
      type: "free_text_field",
      label: "Name of the individual the child lives with",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                $and: [
                  {
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: [
                            "2",
                            "3",
                            "4"
                          ]
                        }
                      }
                    ]
                  },
                  {
                    [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
                  }
                ]
              },
              {
                [`${draft ? "draft-" : ""}child_2-a8908_lives_with_owner`]: "no"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 84,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_2-a8908_lives_with_owner_name` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_2-a8908_lives_with_owner_address`,
      type: "address_field",
      title: "Their address",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                $and: [
                  {
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: [
                            "2",
                            "3",
                            "4"
                          ]
                        }
                      }
                    ]
                  },
                  {
                    [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
                  }
                ]
              },
              {
                [`${draft ? "draft-" : ""}child_2-a8908_lives_with_owner`]: "no"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_2-a8908_lives_with_owner_address` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_2-a8908_lives_with_owner_address_line`,
      type: "iframe_loader",
      src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
      height: "0px",
      input_mapping: {
        address: `${draft ? "draft-" : ""}child_2-a8908_lives_with_owner_address`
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
            $and: [
              {
                $and: [
                  {
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: [
                            "2",
                            "3",
                            "4"
                          ]
                        }
                      }
                    ]
                  },
                  {
                    [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
                  }
                ]
              },
              {
                [`${draft ? "draft-" : ""}child_2-a8908_lives_with_owner`]: "no"
              }
            ]
          }
        ]
      }
    },
    {
      id: `${draft ? "draft-" : ""}child_2-a8908_lives_with_owner_relationship`,
      type: "free_text_field",
      label: "Their relationship to the child",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                $and: [
                  {
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: [
                            "2",
                            "3",
                            "4"
                          ]
                        }
                      }
                    ]
                  },
                  {
                    [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
                  }
                ]
              },
              {
                [`${draft ? "draft-" : ""}child_2-a8908_lives_with_owner`]: "no"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 41,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_2-a8908_lives_with_owner_relationship` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_2-birth_country`,
      type: "free_text_field",
      label: "Country where the child was born",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
              },
              {
                [`${draft ? "draft-" : ""}policy-children_count`]: {
                  $in: [
                    "2",
                    "3",
                    "4"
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
      max_length: 35,
      eim: hasEim("child_2_birth_country", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_2-birth_country` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_2-residence`,
      type: "free_text_field",
      label: "Province or country where the child lives",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
              },
              {
                [`${draft ? "draft-" : ""}policy-children_count`]: {
                  $in: [
                    "2",
                    "3",
                    "4"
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
      max_length: 35,
      eim: hasEim("child_2_residence", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_2-residence` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_2-provider_same`,
      type: "radio_group",
      title: "Name of regular healthcare provider or the clinic the child visits:",
      options: [
        {
          value: "same_as_child_1",
          label: "Same as child 1"
        },
        {
          value: "as_named",
          label: "As named below:"
        }
      ],
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
              },
              {
                [`${draft ? "draft-" : ""}policy-children_count`]: {
                  $in: [
                    "2",
                    "3",
                    "4"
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_2-provider_same` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_2-provider_kind`,
      type: "radio_group",
      title: "Is it a person or a clinic?",
      options: [
        {
          value: "person",
          label: "A healthcare provider (person)"
        },
        {
          value: "clinic",
          label: "A clinic"
        }
      ],
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                $and: [
                  {
                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                  },
                  {
                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                      $in: [
                        "2",
                        "3",
                        "4"
                      ]
                    }
                  }
                ]
              },
              {
                [`${draft ? "draft-" : ""}child_2-provider_same`]: "as_named"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_2-provider_kind` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_2-provider_person_name`,
      type: "name_field",
      title: "Name of regular healthcare provider",
      label: {
        first_name: "First name",
        last_name: "Last name"
      },
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                $and: [
                  {
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: [
                            "2",
                            "3",
                            "4"
                          ]
                        }
                      }
                    ]
                  },
                  {
                    [`${draft ? "draft-" : ""}child_2-provider_same`]: "as_named"
                  }
                ]
              },
              {
                [`${draft ? "draft-" : ""}child_2-provider_kind`]: "person"
              }
            ]
          }
        ]
      },
      errors: {
        first_name_required: "Required",
        last_name_required: "Required",
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_2-provider_person_name` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_2-provider_clinic_name`,
      type: "free_text_field",
      label: "Name of the clinic the child visits",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                $and: [
                  {
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: [
                            "2",
                            "3",
                            "4"
                          ]
                        }
                      }
                    ]
                  },
                  {
                    [`${draft ? "draft-" : ""}child_2-provider_same`]: "as_named"
                  }
                ]
              },
              {
                [`${draft ? "draft-" : ""}child_2-provider_kind`]: "clinic"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_2-provider_clinic_name` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_2-provider_type`,
      type: "radio_group",
      title: "Type of healthcare provider:",
      options: [
        {
          value: "physician",
          label: "Physician"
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
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                $and: [
                  {
                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                  },
                  {
                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                      $in: [
                        "2",
                        "3",
                        "4"
                      ]
                    }
                  }
                ]
              },
              {
                [`${draft ? "draft-" : ""}child_2-provider_same`]: "as_named"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_2-provider_type` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_2-provider_type_other`,
      type: "free_text_field",
      label: "Other type (specify)",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                $and: [
                  {
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: [
                            "2",
                            "3",
                            "4"
                          ]
                        }
                      }
                    ]
                  },
                  {
                    [`${draft ? "draft-" : ""}child_2-provider_same`]: "as_named"
                  }
                ]
              },
              {
                [`${draft ? "draft-" : ""}child_2-provider_type`]: "other"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 49,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_2-provider_type_other` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_2-provider_address`,
      type: "address_field",
      title: "Address",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                $and: [
                  {
                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                  },
                  {
                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                      $in: [
                        "2",
                        "3",
                        "4"
                      ]
                    }
                  }
                ]
              },
              {
                [`${draft ? "draft-" : ""}child_2-provider_same`]: "as_named"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_2-provider_address` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_2-provider_address_line`,
      type: "iframe_loader",
      src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
      height: "0px",
      input_mapping: {
        address: `${draft ? "draft-" : ""}child_2-provider_address`
      },
      meta_data: {
        onRegistered: "inputData = inputData || {}; var a = inputData.address || {}; var num = [a.unit_number, a.building_number].filter(function (x) { return !!x; }).join('-'); var line = [num, a.street_name].filter(function (x) { return !!x; }).join(' '); return line || null;",
        onUpdated: "inputData = inputData || {}; var a = inputData.address || {}; var num = [a.unit_number, a.building_number].filter(function (x) { return !!x; }).join('-'); var line = [num, a.street_name].filter(function (x) { return !!x; }).join(' '); return line || null;"
      },
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                $and: [
                  {
                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                  },
                  {
                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                      $in: [
                        "2",
                        "3",
                        "4"
                      ]
                    }
                  }
                ]
              },
              {
                [`${draft ? "draft-" : ""}child_2-provider_same`]: "as_named"
              }
            ]
          }
        ]
      }
    },
    {
      id: `${draft ? "draft-" : ""}child_2-provider_phone`,
      type: "phone_field",
      label: "Phone number",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                $and: [
                  {
                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                  },
                  {
                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                      $in: [
                        "2",
                        "3",
                        "4"
                      ]
                    }
                  }
                ]
              },
              {
                [`${draft ? "draft-" : ""}child_2-provider_same`]: "as_named"
              }
            ]
          }
        ]
      },
      errors: {
        invalid_phone: "Enter a valid phone number",
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_2-provider_phone` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_3-heading`,
      type: "form_paragraph",
      value: "Child 3",
      style: "background: #D5E8F9; padding: 8px; border-radius: 4px; border-left: 3px solid #2D8DE2; margin-bottom: 12px; display: inline-block; font-weight: bold; font-size: 14px;",
      display_if: {
        $and: [
          {
            [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
          },
          {
            [`${draft ? "draft-" : ""}policy-children_count`]: {
              $in: [
                "3",
                "4"
              ]
            }
          }
        ]
      }
    },
    {
      id: `${draft ? "draft-" : ""}child_3-name`,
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
            [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
          },
          {
            [`${draft ? "draft-" : ""}policy-children_count`]: {
              $in: [
                "3",
                "4"
              ]
            }
          }
        ]
      },
      errors: {
        first_name_required: "Required",
        last_name_required: "Required",
        field_required: "Required"
      },
      eim: hasEim("child_3_name", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_3-name` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_3-middle_name`,
      type: "free_text_field",
      label: "Middle name",
      display_if: {
        $and: [
          {
            [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
          },
          {
            [`${draft ? "draft-" : ""}policy-children_count`]: {
              $in: [
                "3",
                "4"
              ]
            }
          }
        ]
      },
      max_length: 29,
      eim: hasEim("child_3_middle_name", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_3-middle_name` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_3-birthdate`,
      type: "date_field",
      label: "Date of birth",
      validation: {
        age_gte: 0,
        age_lte: 17
      },
      required: required,
      display_if: {
        $and: [
          {
            [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
          },
          {
            [`${draft ? "draft-" : ""}policy-children_count`]: {
              $in: [
                "3",
                "4"
              ]
            }
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid date",
        field_required: "Required"
      },
      eim: hasEim("child_3_birthdate", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_3-birthdate` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_3-sex`,
      type: "radio_group",
      title: "Gender",
      options: [
        {
          value: "male",
          label: "Male"
        },
        {
          value: "female",
          label: "Female"
        }
      ],
      required: required,
      display_if: {
        $and: [
          {
            [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
          },
          {
            [`${draft ? "draft-" : ""}policy-children_count`]: {
              $in: [
                "3",
                "4"
              ]
            }
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      eim: hasEim("child_3_sex", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_3-sex` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_3-relationship`,
      type: "free_text_field",
      label: "Relationship to the first insured person",
      required: required,
      display_if: {
        $and: [
          {
            [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
          },
          {
            [`${draft ? "draft-" : ""}policy-children_count`]: {
              $in: [
                "3",
                "4"
              ]
            }
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 35,
      eim: hasEim("child_3_relationship", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_3-relationship` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_3-age_ifl`,
      type: "iframe_loader",
      src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
      height: "0px",
      input_mapping: {
        birthdate: `${draft ? "draft-" : ""}child_3-birthdate`
      },
      meta_data: {
        onRegistered: "inputData = inputData || {}; var b = inputData.birthdate; if (!b) { return null; } var p = String(b).split('-'); if (p.length !== 3) { return null; } var now = new Date(); var age = now.getFullYear() - parseInt(p[0], 10); var m = now.getMonth() + 1 - parseInt(p[1], 10); if (m < 0 || (m === 0 && now.getDate() < parseInt(p[2], 10))) { age = age - 1; } return age;",
        onUpdated: "inputData = inputData || {}; var b = inputData.birthdate; if (!b) { return null; } var p = String(b).split('-'); if (p.length !== 3) { return null; } var now = new Date(); var age = now.getFullYear() - parseInt(p[0], 10); var m = now.getMonth() + 1 - parseInt(p[1], 10); if (m < 0 || (m === 0 && now.getDate() < parseInt(p[2], 10))) { age = age - 1; } return age;"
      },
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
              },
              {
                [`${draft ? "draft-" : ""}policy-children_count`]: {
                  $in: [
                    "3",
                    "4"
                  ]
                }
              }
            ]
          }
        ]
      }
    },
    {
      id: `${draft ? "draft-" : ""}child_3-a8908_jurisdictions`,
      type: "free_text_field",
      label: "Province or state, and country of residence and birth",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
              },
              {
                [`${draft ? "draft-" : ""}policy-children_count`]: {
                  $in: [
                    "3",
                    "4"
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_3-a8908_jurisdictions` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_3-a8908_term_rider`,
      type: "radio_group",
      title: "Include this child under the child term life insurance rider?",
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
            $and: [
              {
                $and: [
                  {
                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                  },
                  {
                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                      $in: [
                        "3",
                        "4"
                      ]
                    }
                  }
                ]
              },
              {
                "context.coverage.life": "life"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      eim: hasEim("child_3_a8908_term_rider", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_3-a8908_term_rider` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_3-a8908_ci`,
      type: "radio_group",
      title: "Apply for critical illness insurance on this child?",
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
            $and: [
              {
                $and: [
                  {
                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                  },
                  {
                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                      $in: [
                        "3",
                        "4"
                      ]
                    }
                  }
                ]
              },
              {
                "context.coverage.critical_illness": "critical_illness"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_3-a8908_ci` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_3-a8908_ci_amount`,
      type: "radio_group",
      title: "Child critical illness coverage amount",
      options: [
        {
          value: "25k_or_less",
          label: "$25,000 or less"
        },
        {
          value: "over_25k",
          label: "Over $25,000"
        }
      ],
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                $and: [
                  {
                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                  },
                  {
                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                      $in: [
                        "3",
                        "4"
                      ]
                    }
                  }
                ]
              },
              {
                [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_3-a8908_ci_amount` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_3-a8908_coverage_validator`,
      type: "iframe_loader",
      src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
      height: "0px",
      input_mapping: {
        rider: `${draft ? "draft-" : ""}child_3-a8908_term_rider`,
        ci: `${draft ? "draft-" : ""}child_3-a8908_ci`
      },
      meta_data: {
        onRegistered: "inputData = inputData || {}; return inputData.rider === 'yes' || inputData.ci === 'yes';",
        onUpdated: "inputData = inputData || {}; return inputData.rider === 'yes' || inputData.ci === 'yes';"
      },
      required: required,
      errors: {
        field_required: "Each child must be included under the term rider or applied for critical illness insurance."
      },
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
              },
              {
                [`${draft ? "draft-" : ""}policy-children_count`]: {
                  $in: [
                    "3",
                    "4"
                  ]
                }
              }
            ]
          }
        ]
      }
    },
    {
      id: `${draft ? "draft-" : ""}child_3-a8908_lives_with_owner`,
      type: "radio_group",
      title: "Does the child live with the owner of the child policy?",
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
            $and: [
              {
                $and: [
                  {
                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                  },
                  {
                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                      $in: [
                        "3",
                        "4"
                      ]
                    }
                  }
                ]
              },
              {
                [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_3-a8908_lives_with_owner` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_3-a8908_lives_with_owner_name`,
      type: "free_text_field",
      label: "Name of the individual the child lives with",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                $and: [
                  {
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: [
                            "3",
                            "4"
                          ]
                        }
                      }
                    ]
                  },
                  {
                    [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
                  }
                ]
              },
              {
                [`${draft ? "draft-" : ""}child_3-a8908_lives_with_owner`]: "no"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 84,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_3-a8908_lives_with_owner_name` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_3-a8908_lives_with_owner_address`,
      type: "address_field",
      title: "Their address",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                $and: [
                  {
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: [
                            "3",
                            "4"
                          ]
                        }
                      }
                    ]
                  },
                  {
                    [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
                  }
                ]
              },
              {
                [`${draft ? "draft-" : ""}child_3-a8908_lives_with_owner`]: "no"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_3-a8908_lives_with_owner_address` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_3-a8908_lives_with_owner_address_line`,
      type: "iframe_loader",
      src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
      height: "0px",
      input_mapping: {
        address: `${draft ? "draft-" : ""}child_3-a8908_lives_with_owner_address`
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
            $and: [
              {
                $and: [
                  {
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: [
                            "3",
                            "4"
                          ]
                        }
                      }
                    ]
                  },
                  {
                    [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
                  }
                ]
              },
              {
                [`${draft ? "draft-" : ""}child_3-a8908_lives_with_owner`]: "no"
              }
            ]
          }
        ]
      }
    },
    {
      id: `${draft ? "draft-" : ""}child_3-a8908_lives_with_owner_relationship`,
      type: "free_text_field",
      label: "Their relationship to the child",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                $and: [
                  {
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: [
                            "3",
                            "4"
                          ]
                        }
                      }
                    ]
                  },
                  {
                    [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
                  }
                ]
              },
              {
                [`${draft ? "draft-" : ""}child_3-a8908_lives_with_owner`]: "no"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 41,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_3-a8908_lives_with_owner_relationship` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_3-birth_country`,
      type: "free_text_field",
      label: "Country where the child was born",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
              },
              {
                [`${draft ? "draft-" : ""}policy-children_count`]: {
                  $in: [
                    "3",
                    "4"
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
      max_length: 35,
      eim: hasEim("child_3_birth_country", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_3-birth_country` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_3-residence`,
      type: "free_text_field",
      label: "Province or country where the child lives",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
              },
              {
                [`${draft ? "draft-" : ""}policy-children_count`]: {
                  $in: [
                    "3",
                    "4"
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
      max_length: 35,
      eim: hasEim("child_3_residence", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_3-residence` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_3-provider_same`,
      type: "radio_group",
      title: "Name of regular healthcare provider or the clinic the child visits:",
      options: [
        {
          value: "same_as_child_1",
          label: "Same as child 1"
        },
        {
          value: "as_named",
          label: "As named below:"
        }
      ],
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
              },
              {
                [`${draft ? "draft-" : ""}policy-children_count`]: {
                  $in: [
                    "3",
                    "4"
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_3-provider_same` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_3-provider_kind`,
      type: "radio_group",
      title: "Is it a person or a clinic?",
      options: [
        {
          value: "person",
          label: "A healthcare provider (person)"
        },
        {
          value: "clinic",
          label: "A clinic"
        }
      ],
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                $and: [
                  {
                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                  },
                  {
                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                      $in: [
                        "3",
                        "4"
                      ]
                    }
                  }
                ]
              },
              {
                [`${draft ? "draft-" : ""}child_3-provider_same`]: "as_named"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_3-provider_kind` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_3-provider_person_name`,
      type: "name_field",
      title: "Name of regular healthcare provider",
      label: {
        first_name: "First name",
        last_name: "Last name"
      },
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                $and: [
                  {
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: [
                            "3",
                            "4"
                          ]
                        }
                      }
                    ]
                  },
                  {
                    [`${draft ? "draft-" : ""}child_3-provider_same`]: "as_named"
                  }
                ]
              },
              {
                [`${draft ? "draft-" : ""}child_3-provider_kind`]: "person"
              }
            ]
          }
        ]
      },
      errors: {
        first_name_required: "Required",
        last_name_required: "Required",
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_3-provider_person_name` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_3-provider_clinic_name`,
      type: "free_text_field",
      label: "Name of the clinic the child visits",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                $and: [
                  {
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: [
                            "3",
                            "4"
                          ]
                        }
                      }
                    ]
                  },
                  {
                    [`${draft ? "draft-" : ""}child_3-provider_same`]: "as_named"
                  }
                ]
              },
              {
                [`${draft ? "draft-" : ""}child_3-provider_kind`]: "clinic"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_3-provider_clinic_name` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_3-provider_type`,
      type: "radio_group",
      title: "Type of healthcare provider:",
      options: [
        {
          value: "physician",
          label: "Physician"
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
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                $and: [
                  {
                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                  },
                  {
                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                      $in: [
                        "3",
                        "4"
                      ]
                    }
                  }
                ]
              },
              {
                [`${draft ? "draft-" : ""}child_3-provider_same`]: "as_named"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_3-provider_type` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_3-provider_type_other`,
      type: "free_text_field",
      label: "Other type (specify)",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                $and: [
                  {
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: [
                            "3",
                            "4"
                          ]
                        }
                      }
                    ]
                  },
                  {
                    [`${draft ? "draft-" : ""}child_3-provider_same`]: "as_named"
                  }
                ]
              },
              {
                [`${draft ? "draft-" : ""}child_3-provider_type`]: "other"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 49,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_3-provider_type_other` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_3-provider_address`,
      type: "address_field",
      title: "Address",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                $and: [
                  {
                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                  },
                  {
                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                      $in: [
                        "3",
                        "4"
                      ]
                    }
                  }
                ]
              },
              {
                [`${draft ? "draft-" : ""}child_3-provider_same`]: "as_named"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_3-provider_address` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_3-provider_address_line`,
      type: "iframe_loader",
      src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
      height: "0px",
      input_mapping: {
        address: `${draft ? "draft-" : ""}child_3-provider_address`
      },
      meta_data: {
        onRegistered: "inputData = inputData || {}; var a = inputData.address || {}; var num = [a.unit_number, a.building_number].filter(function (x) { return !!x; }).join('-'); var line = [num, a.street_name].filter(function (x) { return !!x; }).join(' '); return line || null;",
        onUpdated: "inputData = inputData || {}; var a = inputData.address || {}; var num = [a.unit_number, a.building_number].filter(function (x) { return !!x; }).join('-'); var line = [num, a.street_name].filter(function (x) { return !!x; }).join(' '); return line || null;"
      },
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                $and: [
                  {
                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                  },
                  {
                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                      $in: [
                        "3",
                        "4"
                      ]
                    }
                  }
                ]
              },
              {
                [`${draft ? "draft-" : ""}child_3-provider_same`]: "as_named"
              }
            ]
          }
        ]
      }
    },
    {
      id: `${draft ? "draft-" : ""}child_3-provider_phone`,
      type: "phone_field",
      label: "Phone number",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                $and: [
                  {
                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                  },
                  {
                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                      $in: [
                        "3",
                        "4"
                      ]
                    }
                  }
                ]
              },
              {
                [`${draft ? "draft-" : ""}child_3-provider_same`]: "as_named"
              }
            ]
          }
        ]
      },
      errors: {
        invalid_phone: "Enter a valid phone number",
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_3-provider_phone` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_4-heading`,
      type: "form_paragraph",
      value: "Child 4",
      style: "background: #D5E8F9; padding: 8px; border-radius: 4px; border-left: 3px solid #2D8DE2; margin-bottom: 12px; display: inline-block; font-weight: bold; font-size: 14px;",
      display_if: {
        $and: [
          {
            [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
          },
          {
            [`${draft ? "draft-" : ""}policy-children_count`]: {
              $in: [
                "4"
              ]
            }
          }
        ]
      }
    },
    {
      id: `${draft ? "draft-" : ""}child_4-name`,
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
            [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
          },
          {
            [`${draft ? "draft-" : ""}policy-children_count`]: {
              $in: [
                "4"
              ]
            }
          }
        ]
      },
      errors: {
        first_name_required: "Required",
        last_name_required: "Required",
        field_required: "Required"
      },
      eim: hasEim("child_4_name", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_4-name` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_4-middle_name`,
      type: "free_text_field",
      label: "Middle name",
      display_if: {
        $and: [
          {
            [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
          },
          {
            [`${draft ? "draft-" : ""}policy-children_count`]: {
              $in: [
                "4"
              ]
            }
          }
        ]
      },
      max_length: 29,
      eim: hasEim("child_4_middle_name", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_4-middle_name` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_4-birthdate`,
      type: "date_field",
      label: "Date of birth",
      validation: {
        age_gte: 0,
        age_lte: 17
      },
      required: required,
      display_if: {
        $and: [
          {
            [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
          },
          {
            [`${draft ? "draft-" : ""}policy-children_count`]: {
              $in: [
                "4"
              ]
            }
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid date",
        field_required: "Required"
      },
      eim: hasEim("child_4_birthdate", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_4-birthdate` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_4-sex`,
      type: "radio_group",
      title: "Gender",
      options: [
        {
          value: "male",
          label: "Male"
        },
        {
          value: "female",
          label: "Female"
        }
      ],
      required: required,
      display_if: {
        $and: [
          {
            [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
          },
          {
            [`${draft ? "draft-" : ""}policy-children_count`]: {
              $in: [
                "4"
              ]
            }
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      eim: hasEim("child_4_sex", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_4-sex` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_4-relationship`,
      type: "free_text_field",
      label: "Relationship to the first insured person",
      required: required,
      display_if: {
        $and: [
          {
            [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
          },
          {
            [`${draft ? "draft-" : ""}policy-children_count`]: {
              $in: [
                "4"
              ]
            }
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 35,
      eim: hasEim("child_4_relationship", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_4-relationship` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_4-age_ifl`,
      type: "iframe_loader",
      src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
      height: "0px",
      input_mapping: {
        birthdate: `${draft ? "draft-" : ""}child_4-birthdate`
      },
      meta_data: {
        onRegistered: "inputData = inputData || {}; var b = inputData.birthdate; if (!b) { return null; } var p = String(b).split('-'); if (p.length !== 3) { return null; } var now = new Date(); var age = now.getFullYear() - parseInt(p[0], 10); var m = now.getMonth() + 1 - parseInt(p[1], 10); if (m < 0 || (m === 0 && now.getDate() < parseInt(p[2], 10))) { age = age - 1; } return age;",
        onUpdated: "inputData = inputData || {}; var b = inputData.birthdate; if (!b) { return null; } var p = String(b).split('-'); if (p.length !== 3) { return null; } var now = new Date(); var age = now.getFullYear() - parseInt(p[0], 10); var m = now.getMonth() + 1 - parseInt(p[1], 10); if (m < 0 || (m === 0 && now.getDate() < parseInt(p[2], 10))) { age = age - 1; } return age;"
      },
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
              },
              {
                [`${draft ? "draft-" : ""}policy-children_count`]: {
                  $in: [
                    "4"
                  ]
                }
              }
            ]
          }
        ]
      }
    },
    {
      id: `${draft ? "draft-" : ""}child_4-a8908_jurisdictions`,
      type: "free_text_field",
      label: "Province or state, and country of residence and birth",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
              },
              {
                [`${draft ? "draft-" : ""}policy-children_count`]: {
                  $in: [
                    "4"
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_4-a8908_jurisdictions` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_4-a8908_term_rider`,
      type: "radio_group",
      title: "Include this child under the child term life insurance rider?",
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
            $and: [
              {
                $and: [
                  {
                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                  },
                  {
                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                      $in: [
                        "4"
                      ]
                    }
                  }
                ]
              },
              {
                "context.coverage.life": "life"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      eim: hasEim("child_4_a8908_term_rider", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_4-a8908_term_rider` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_4-a8908_ci`,
      type: "radio_group",
      title: "Apply for critical illness insurance on this child?",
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
            $and: [
              {
                $and: [
                  {
                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                  },
                  {
                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                      $in: [
                        "4"
                      ]
                    }
                  }
                ]
              },
              {
                "context.coverage.critical_illness": "critical_illness"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_4-a8908_ci` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_4-a8908_ci_amount`,
      type: "radio_group",
      title: "Child critical illness coverage amount",
      options: [
        {
          value: "25k_or_less",
          label: "$25,000 or less"
        },
        {
          value: "over_25k",
          label: "Over $25,000"
        }
      ],
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                $and: [
                  {
                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                  },
                  {
                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                      $in: [
                        "4"
                      ]
                    }
                  }
                ]
              },
              {
                [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_4-a8908_ci_amount` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_4-a8908_coverage_validator`,
      type: "iframe_loader",
      src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
      height: "0px",
      input_mapping: {
        rider: `${draft ? "draft-" : ""}child_4-a8908_term_rider`,
        ci: `${draft ? "draft-" : ""}child_4-a8908_ci`
      },
      meta_data: {
        onRegistered: "inputData = inputData || {}; return inputData.rider === 'yes' || inputData.ci === 'yes';",
        onUpdated: "inputData = inputData || {}; return inputData.rider === 'yes' || inputData.ci === 'yes';"
      },
      required: required,
      errors: {
        field_required: "Each child must be included under the term rider or applied for critical illness insurance."
      },
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
              },
              {
                [`${draft ? "draft-" : ""}policy-children_count`]: {
                  $in: [
                    "4"
                  ]
                }
              }
            ]
          }
        ]
      }
    },
    {
      id: `${draft ? "draft-" : ""}child_4-a8908_lives_with_owner`,
      type: "radio_group",
      title: "Does the child live with the owner of the child policy?",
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
            $and: [
              {
                $and: [
                  {
                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                  },
                  {
                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                      $in: [
                        "4"
                      ]
                    }
                  }
                ]
              },
              {
                [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_4-a8908_lives_with_owner` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_4-a8908_lives_with_owner_name`,
      type: "free_text_field",
      label: "Name of the individual the child lives with",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                $and: [
                  {
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: [
                            "4"
                          ]
                        }
                      }
                    ]
                  },
                  {
                    [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
                  }
                ]
              },
              {
                [`${draft ? "draft-" : ""}child_4-a8908_lives_with_owner`]: "no"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 84,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_4-a8908_lives_with_owner_name` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_4-a8908_lives_with_owner_address`,
      type: "address_field",
      title: "Their address",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                $and: [
                  {
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: [
                            "4"
                          ]
                        }
                      }
                    ]
                  },
                  {
                    [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
                  }
                ]
              },
              {
                [`${draft ? "draft-" : ""}child_4-a8908_lives_with_owner`]: "no"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_4-a8908_lives_with_owner_address` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_4-a8908_lives_with_owner_address_line`,
      type: "iframe_loader",
      src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
      height: "0px",
      input_mapping: {
        address: `${draft ? "draft-" : ""}child_4-a8908_lives_with_owner_address`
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
            $and: [
              {
                $and: [
                  {
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: [
                            "4"
                          ]
                        }
                      }
                    ]
                  },
                  {
                    [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
                  }
                ]
              },
              {
                [`${draft ? "draft-" : ""}child_4-a8908_lives_with_owner`]: "no"
              }
            ]
          }
        ]
      }
    },
    {
      id: `${draft ? "draft-" : ""}child_4-a8908_lives_with_owner_relationship`,
      type: "free_text_field",
      label: "Their relationship to the child",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                $and: [
                  {
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: [
                            "4"
                          ]
                        }
                      }
                    ]
                  },
                  {
                    [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
                  }
                ]
              },
              {
                [`${draft ? "draft-" : ""}child_4-a8908_lives_with_owner`]: "no"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 41,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_4-a8908_lives_with_owner_relationship` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_child_contact_heading`,
      type: "form_paragraph",
      value: "Contact for the children: a parent or legal guardian with full knowledge of each child’s personal and medical information",
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $or: [
              {
                $and: [
                  {
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: [
                            "1",
                            "2",
                            "3",
                            "4"
                          ]
                        }
                      }
                    ]
                  },
                  {
                    [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
                  }
                ]
              },
              {
                $and: [
                  {
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: [
                            "2",
                            "3",
                            "4"
                          ]
                        }
                      }
                    ]
                  },
                  {
                    [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
                  }
                ]
              },
              {
                $and: [
                  {
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: [
                            "3",
                            "4"
                          ]
                        }
                      }
                    ]
                  },
                  {
                    [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
                  }
                ]
              },
              {
                $and: [
                  {
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: [
                            "4"
                          ]
                        }
                      }
                    ]
                  },
                  {
                    [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
                  }
                ]
              }
            ]
          }
        ]
      }
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_child_contact_children`,
      type: "checkbox_group",
      title: "The children this contact applies to",
      options: [
        {
          value: "child_1",
          label: "Child 1"
        },
        {
          value: "child_2",
          label: "Child 2"
        },
        {
          value: "child_3",
          label: "Child 3"
        },
        {
          value: "child_4",
          label: "Child 4"
        }
      ],
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $or: [
              {
                $and: [
                  {
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: [
                            "1",
                            "2",
                            "3",
                            "4"
                          ]
                        }
                      }
                    ]
                  },
                  {
                    [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
                  }
                ]
              },
              {
                $and: [
                  {
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: [
                            "2",
                            "3",
                            "4"
                          ]
                        }
                      }
                    ]
                  },
                  {
                    [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
                  }
                ]
              },
              {
                $and: [
                  {
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: [
                            "3",
                            "4"
                          ]
                        }
                      }
                    ]
                  },
                  {
                    [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
                  }
                ]
              },
              {
                $and: [
                  {
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: [
                            "4"
                          ]
                        }
                      }
                    ]
                  },
                  {
                    [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
                  }
                ]
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-a8908_child_contact_children` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_child_contact_name`,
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
            "context.application_form": "17-8908"
          },
          {
            $or: [
              {
                $and: [
                  {
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: [
                            "1",
                            "2",
                            "3",
                            "4"
                          ]
                        }
                      }
                    ]
                  },
                  {
                    [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
                  }
                ]
              },
              {
                $and: [
                  {
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: [
                            "2",
                            "3",
                            "4"
                          ]
                        }
                      }
                    ]
                  },
                  {
                    [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
                  }
                ]
              },
              {
                $and: [
                  {
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: [
                            "3",
                            "4"
                          ]
                        }
                      }
                    ]
                  },
                  {
                    [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
                  }
                ]
              },
              {
                $and: [
                  {
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: [
                            "4"
                          ]
                        }
                      }
                    ]
                  },
                  {
                    [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
                  }
                ]
              }
            ]
          }
        ]
      },
      errors: {
        first_name_required: "Required",
        last_name_required: "Required",
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-a8908_child_contact_name` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_child_contact_middle_name`,
      type: "free_text_field",
      label: "Middle name",
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $or: [
              {
                $and: [
                  {
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: [
                            "1",
                            "2",
                            "3",
                            "4"
                          ]
                        }
                      }
                    ]
                  },
                  {
                    [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
                  }
                ]
              },
              {
                $and: [
                  {
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: [
                            "2",
                            "3",
                            "4"
                          ]
                        }
                      }
                    ]
                  },
                  {
                    [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
                  }
                ]
              },
              {
                $and: [
                  {
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: [
                            "3",
                            "4"
                          ]
                        }
                      }
                    ]
                  },
                  {
                    [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
                  }
                ]
              },
              {
                $and: [
                  {
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: [
                            "4"
                          ]
                        }
                      }
                    ]
                  },
                  {
                    [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
                  }
                ]
              }
            ]
          }
        ]
      },
      max_length: 52,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-a8908_child_contact_middle_name` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_child_contact_best_phone`,
      type: "radio_group",
      title: "Preferred contact number",
      options: [
        {
          value: "home",
          label: "Home phone"
        },
        {
          value: "cell",
          label: "Cell phone"
        },
        {
          value: "work",
          label: "Work phone"
        }
      ],
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $or: [
              {
                $and: [
                  {
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: [
                            "1",
                            "2",
                            "3",
                            "4"
                          ]
                        }
                      }
                    ]
                  },
                  {
                    [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
                  }
                ]
              },
              {
                $and: [
                  {
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: [
                            "2",
                            "3",
                            "4"
                          ]
                        }
                      }
                    ]
                  },
                  {
                    [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
                  }
                ]
              },
              {
                $and: [
                  {
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: [
                            "3",
                            "4"
                          ]
                        }
                      }
                    ]
                  },
                  {
                    [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
                  }
                ]
              },
              {
                $and: [
                  {
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: [
                            "4"
                          ]
                        }
                      }
                    ]
                  },
                  {
                    [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
                  }
                ]
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-a8908_child_contact_best_phone` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_child_contact_home_phone`,
      type: "phone_field",
      label: "Home phone",
      required_if: {
        [`${draft ? "draft-" : ""}policy-a8908_child_contact_best_phone`]: "home"
      },
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $or: [
              {
                $and: [
                  {
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: [
                            "1",
                            "2",
                            "3",
                            "4"
                          ]
                        }
                      }
                    ]
                  },
                  {
                    [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
                  }
                ]
              },
              {
                $and: [
                  {
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: [
                            "2",
                            "3",
                            "4"
                          ]
                        }
                      }
                    ]
                  },
                  {
                    [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
                  }
                ]
              },
              {
                $and: [
                  {
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: [
                            "3",
                            "4"
                          ]
                        }
                      }
                    ]
                  },
                  {
                    [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
                  }
                ]
              },
              {
                $and: [
                  {
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: [
                            "4"
                          ]
                        }
                      }
                    ]
                  },
                  {
                    [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
                  }
                ]
              }
            ]
          }
        ]
      },
      errors: {
        invalid_phone: "Enter a valid phone number",
        field_required: "Required for the preferred contact number"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-a8908_child_contact_home_phone` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_child_contact_cell_phone`,
      type: "phone_field",
      label: "Cell phone",
      required_if: {
        [`${draft ? "draft-" : ""}policy-a8908_child_contact_best_phone`]: "cell"
      },
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $or: [
              {
                $and: [
                  {
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: [
                            "1",
                            "2",
                            "3",
                            "4"
                          ]
                        }
                      }
                    ]
                  },
                  {
                    [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
                  }
                ]
              },
              {
                $and: [
                  {
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: [
                            "2",
                            "3",
                            "4"
                          ]
                        }
                      }
                    ]
                  },
                  {
                    [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
                  }
                ]
              },
              {
                $and: [
                  {
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: [
                            "3",
                            "4"
                          ]
                        }
                      }
                    ]
                  },
                  {
                    [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
                  }
                ]
              },
              {
                $and: [
                  {
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: [
                            "4"
                          ]
                        }
                      }
                    ]
                  },
                  {
                    [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
                  }
                ]
              }
            ]
          }
        ]
      },
      errors: {
        invalid_phone: "Enter a valid phone number",
        field_required: "Required for the preferred contact number"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-a8908_child_contact_cell_phone` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_child_contact_work_phone`,
      type: "phone_field",
      label: "Work phone",
      required_if: {
        [`${draft ? "draft-" : ""}policy-a8908_child_contact_best_phone`]: "work"
      },
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $or: [
              {
                $and: [
                  {
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: [
                            "1",
                            "2",
                            "3",
                            "4"
                          ]
                        }
                      }
                    ]
                  },
                  {
                    [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
                  }
                ]
              },
              {
                $and: [
                  {
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: [
                            "2",
                            "3",
                            "4"
                          ]
                        }
                      }
                    ]
                  },
                  {
                    [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
                  }
                ]
              },
              {
                $and: [
                  {
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: [
                            "3",
                            "4"
                          ]
                        }
                      }
                    ]
                  },
                  {
                    [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
                  }
                ]
              },
              {
                $and: [
                  {
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: [
                            "4"
                          ]
                        }
                      }
                    ]
                  },
                  {
                    [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
                  }
                ]
              }
            ]
          }
        ]
      },
      errors: {
        invalid_phone: "Enter a valid phone number",
        field_required: "Required for the preferred contact number"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-a8908_child_contact_work_phone` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_child_contact_best_time`,
      type: "checkbox_group",
      title: "Best time to call, if a customer interview is required",
      options: [
        {
          value: "day",
          label: "Day"
        },
        {
          value: "evening",
          label: "Evening"
        }
      ],
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $or: [
              {
                $and: [
                  {
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: [
                            "1",
                            "2",
                            "3",
                            "4"
                          ]
                        }
                      }
                    ]
                  },
                  {
                    [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
                  }
                ]
              },
              {
                $and: [
                  {
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: [
                            "2",
                            "3",
                            "4"
                          ]
                        }
                      }
                    ]
                  },
                  {
                    [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
                  }
                ]
              },
              {
                $and: [
                  {
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: [
                            "3",
                            "4"
                          ]
                        }
                      }
                    ]
                  },
                  {
                    [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
                  }
                ]
              },
              {
                $and: [
                  {
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: [
                            "4"
                          ]
                        }
                      }
                    ]
                  },
                  {
                    [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
                  }
                ]
              }
            ]
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-a8908_child_contact_best_time` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_child_owner`,
      type: "radio_group",
      title: "Who will be the owner of any child policy issued?",
      options: [
        {
          value: "adult_insured",
          label: "The adult first insured"
        },
        {
          value: "other",
          label: "Other individual, as named below"
        }
      ],
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $or: [
              {
                $and: [
                  {
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: [
                            "1",
                            "2",
                            "3",
                            "4"
                          ]
                        }
                      }
                    ]
                  },
                  {
                    [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
                  }
                ]
              },
              {
                $and: [
                  {
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: [
                            "2",
                            "3",
                            "4"
                          ]
                        }
                      }
                    ]
                  },
                  {
                    [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
                  }
                ]
              },
              {
                $and: [
                  {
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: [
                            "3",
                            "4"
                          ]
                        }
                      }
                    ]
                  },
                  {
                    [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
                  }
                ]
              },
              {
                $and: [
                  {
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: [
                            "4"
                          ]
                        }
                      }
                    ]
                  },
                  {
                    [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
                  }
                ]
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-a8908_child_owner` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_child_illustration_date`,
      type: "date_field",
      label: "Product information is provided in the illustration dated",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $or: [
              {
                $and: [
                  {
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: [
                            "1",
                            "2",
                            "3",
                            "4"
                          ]
                        }
                      }
                    ]
                  },
                  {
                    [`${draft ? "draft-" : ""}child_1-a8908_ci`]: "yes"
                  }
                ]
              },
              {
                $and: [
                  {
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: [
                            "2",
                            "3",
                            "4"
                          ]
                        }
                      }
                    ]
                  },
                  {
                    [`${draft ? "draft-" : ""}child_2-a8908_ci`]: "yes"
                  }
                ]
              },
              {
                $and: [
                  {
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: [
                            "3",
                            "4"
                          ]
                        }
                      }
                    ]
                  },
                  {
                    [`${draft ? "draft-" : ""}child_3-a8908_ci`]: "yes"
                  }
                ]
              },
              {
                $and: [
                  {
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: [
                            "4"
                          ]
                        }
                      }
                    ]
                  },
                  {
                    [`${draft ? "draft-" : ""}child_4-a8908_ci`]: "yes"
                  }
                ]
              }
            ]
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid date",
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-a8908_child_illustration_date` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_children_print_ifl`,
      type: "iframe_loader",
      src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
      height: "0px",
      input_mapping: {
        added: `${draft ? "draft-" : ""}policy-children_added`,
        count: `${draft ? "draft-" : ""}policy-children_count`,
        n1: `${draft ? "draft-" : ""}child_1-name`,
        m1: `${draft ? "draft-" : ""}child_1-middle_name`,
        b1: `${draft ? "draft-" : ""}child_1-birthdate`,
        s1: `${draft ? "draft-" : ""}child_1-sex`,
        r1: `${draft ? "draft-" : ""}child_1-relationship`,
        j1: `${draft ? "draft-" : ""}child_1-a8908_jurisdictions`,
        t1: `${draft ? "draft-" : ""}child_1-a8908_term_rider`,
        c1: `${draft ? "draft-" : ""}child_1-a8908_ci`,
        n2: `${draft ? "draft-" : ""}child_2-name`,
        m2: `${draft ? "draft-" : ""}child_2-middle_name`,
        b2: `${draft ? "draft-" : ""}child_2-birthdate`,
        s2: `${draft ? "draft-" : ""}child_2-sex`,
        r2: `${draft ? "draft-" : ""}child_2-relationship`,
        j2: `${draft ? "draft-" : ""}child_2-a8908_jurisdictions`,
        t2: `${draft ? "draft-" : ""}child_2-a8908_term_rider`,
        c2: `${draft ? "draft-" : ""}child_2-a8908_ci`,
        n3: `${draft ? "draft-" : ""}child_3-name`,
        m3: `${draft ? "draft-" : ""}child_3-middle_name`,
        b3: `${draft ? "draft-" : ""}child_3-birthdate`,
        s3: `${draft ? "draft-" : ""}child_3-sex`,
        r3: `${draft ? "draft-" : ""}child_3-relationship`,
        j3: `${draft ? "draft-" : ""}child_3-a8908_jurisdictions`,
        t3: `${draft ? "draft-" : ""}child_3-a8908_term_rider`,
        c3: `${draft ? "draft-" : ""}child_3-a8908_ci`,
        n4: `${draft ? "draft-" : ""}child_4-name`,
        m4: `${draft ? "draft-" : ""}child_4-middle_name`,
        b4: `${draft ? "draft-" : ""}child_4-birthdate`,
        s4: `${draft ? "draft-" : ""}child_4-sex`,
        r4: `${draft ? "draft-" : ""}child_4-relationship`,
        j4: `${draft ? "draft-" : ""}child_4-a8908_jurisdictions`,
        t4: `${draft ? "draft-" : ""}child_4-a8908_term_rider`,
        c4: `${draft ? "draft-" : ""}child_4-a8908_ci`
      },
      meta_data: {
        onRegistered: "inputData = inputData || {}; var d = inputData, o = {}; if (d.added !== 'yes') { return o; } var count = parseInt(d.count || '0', 10); for (var n = 1; n <= 4; n++) { if (n > count) { continue; } var nm = d['n' + n] || {}; var base = {first: nm.first_name || '', middle: d['m' + n] || '', last: nm.last_name || '', dob: d['b' + n] || '', sex: d['s' + n] || '', rel: d['r' + n] || '', jur: d['j' + n] || ''}; var k; if (d['t' + n] === 'yes') { for (k in base) { o['r' + n + '_' + k] = base[k]; } } if (d['c' + n] === 'yes') { for (k in base) { if (k !== 'rel') { o['c' + n + '_' + k] = base[k]; } } } } return o;",
        onUpdated: "inputData = inputData || {}; var d = inputData, o = {}; if (d.added !== 'yes') { return o; } var count = parseInt(d.count || '0', 10); for (var n = 1; n <= 4; n++) { if (n > count) { continue; } var nm = d['n' + n] || {}; var base = {first: nm.first_name || '', middle: d['m' + n] || '', last: nm.last_name || '', dob: d['b' + n] || '', sex: d['s' + n] || '', rel: d['r' + n] || '', jur: d['j' + n] || ''}; var k; if (d['t' + n] === 'yes') { for (k in base) { o['r' + n + '_' + k] = base[k]; } } if (d['c' + n] === 'yes') { for (k in base) { if (k !== 'rel') { o['c' + n + '_' + k] = base[k]; } } } } return o;"
      },
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
          }
        ]
      }
    },
    {
      id: `${draft ? "draft-" : ""}child_4-birth_country`,
      type: "free_text_field",
      label: "Country where the child was born",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
              },
              {
                [`${draft ? "draft-" : ""}policy-children_count`]: {
                  $in: [
                    "4"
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
      max_length: 35,
      eim: hasEim("child_4_birth_country", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_4-birth_country` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_4-residence`,
      type: "free_text_field",
      label: "Province or country where the child lives",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
              },
              {
                [`${draft ? "draft-" : ""}policy-children_count`]: {
                  $in: [
                    "4"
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
      max_length: 35,
      eim: hasEim("child_4_residence", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_4-residence` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_4-provider_same`,
      type: "radio_group",
      title: "Name of regular healthcare provider or the clinic the child visits:",
      options: [
        {
          value: "same_as_child_1",
          label: "Same as child 1"
        },
        {
          value: "as_named",
          label: "As named below:"
        }
      ],
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
              },
              {
                [`${draft ? "draft-" : ""}policy-children_count`]: {
                  $in: [
                    "4"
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_4-provider_same` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_4-provider_kind`,
      type: "radio_group",
      title: "Is it a person or a clinic?",
      options: [
        {
          value: "person",
          label: "A healthcare provider (person)"
        },
        {
          value: "clinic",
          label: "A clinic"
        }
      ],
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                $and: [
                  {
                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                  },
                  {
                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                      $in: [
                        "4"
                      ]
                    }
                  }
                ]
              },
              {
                [`${draft ? "draft-" : ""}child_4-provider_same`]: "as_named"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_4-provider_kind` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_4-provider_person_name`,
      type: "name_field",
      title: "Name of regular healthcare provider",
      label: {
        first_name: "First name",
        last_name: "Last name"
      },
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                $and: [
                  {
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: [
                            "4"
                          ]
                        }
                      }
                    ]
                  },
                  {
                    [`${draft ? "draft-" : ""}child_4-provider_same`]: "as_named"
                  }
                ]
              },
              {
                [`${draft ? "draft-" : ""}child_4-provider_kind`]: "person"
              }
            ]
          }
        ]
      },
      errors: {
        first_name_required: "Required",
        last_name_required: "Required",
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_4-provider_person_name` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_4-provider_clinic_name`,
      type: "free_text_field",
      label: "Name of the clinic the child visits",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                $and: [
                  {
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: [
                            "4"
                          ]
                        }
                      }
                    ]
                  },
                  {
                    [`${draft ? "draft-" : ""}child_4-provider_same`]: "as_named"
                  }
                ]
              },
              {
                [`${draft ? "draft-" : ""}child_4-provider_kind`]: "clinic"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_4-provider_clinic_name` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_4-provider_type`,
      type: "radio_group",
      title: "Type of healthcare provider:",
      options: [
        {
          value: "physician",
          label: "Physician"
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
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                $and: [
                  {
                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                  },
                  {
                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                      $in: [
                        "4"
                      ]
                    }
                  }
                ]
              },
              {
                [`${draft ? "draft-" : ""}child_4-provider_same`]: "as_named"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_4-provider_type` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_4-provider_type_other`,
      type: "free_text_field",
      label: "Other type (specify)",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                $and: [
                  {
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: [
                            "4"
                          ]
                        }
                      }
                    ]
                  },
                  {
                    [`${draft ? "draft-" : ""}child_4-provider_same`]: "as_named"
                  }
                ]
              },
              {
                [`${draft ? "draft-" : ""}child_4-provider_type`]: "other"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 49,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_4-provider_type_other` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_4-provider_address`,
      type: "address_field",
      title: "Address",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                $and: [
                  {
                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                  },
                  {
                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                      $in: [
                        "4"
                      ]
                    }
                  }
                ]
              },
              {
                [`${draft ? "draft-" : ""}child_4-provider_same`]: "as_named"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_4-provider_address` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_4-provider_address_line`,
      type: "iframe_loader",
      src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
      height: "0px",
      input_mapping: {
        address: `${draft ? "draft-" : ""}child_4-provider_address`
      },
      meta_data: {
        onRegistered: "inputData = inputData || {}; var a = inputData.address || {}; var num = [a.unit_number, a.building_number].filter(function (x) { return !!x; }).join('-'); var line = [num, a.street_name].filter(function (x) { return !!x; }).join(' '); return line || null;",
        onUpdated: "inputData = inputData || {}; var a = inputData.address || {}; var num = [a.unit_number, a.building_number].filter(function (x) { return !!x; }).join('-'); var line = [num, a.street_name].filter(function (x) { return !!x; }).join(' '); return line || null;"
      },
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                $and: [
                  {
                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                  },
                  {
                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                      $in: [
                        "4"
                      ]
                    }
                  }
                ]
              },
              {
                [`${draft ? "draft-" : ""}child_4-provider_same`]: "as_named"
              }
            ]
          }
        ]
      }
    },
    {
      id: `${draft ? "draft-" : ""}child_4-provider_phone`,
      type: "phone_field",
      label: "Phone number",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                $and: [
                  {
                    [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                  },
                  {
                    [`${draft ? "draft-" : ""}policy-children_count`]: {
                      $in: [
                        "4"
                      ]
                    }
                  }
                ]
              },
              {
                [`${draft ? "draft-" : ""}child_4-provider_same`]: "as_named"
              }
            ]
          }
        ]
      },
      errors: {
        invalid_phone: "Enter a valid phone number",
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_4-provider_phone` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_children_heading`,
      type: "form_paragraph",
      value: "Children: the child term life insurance rider and children’s critical illness insurance",
      display_if: {
        "context.application_form": "17-8908"
      }
    }
  ].filter(({ should_compile }) => should_compile || should_compile === undefined);

  removeShouldCompile(fields);
  return applyDisplayIf(fields, display_if);
};
