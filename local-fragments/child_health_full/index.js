/**
 * Section 15 for one child (17-8908).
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
      id: `${prefix}-a8908_s15_heading`,
      type: "form_paragraph",
      value: `Personal and medical information for child ${prefix.slice(-1)}`,
      style: "background: #D5E8F9; padding: 8px; border-radius: 4px; border-left: 3px solid #2D8DE2; margin-bottom: 12px; display: inline-block; font-weight: bold; font-size: 14px;",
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
                          $in: ["1", "2", "3", "4"].slice(Number(prefix.slice(-1)) - 1)
                        }
                      }
                    ]
                  },
                  {
                    [`${prefix}-a8908_ci`]: "yes"
                  }
                ]
              },
              {
                [`${prefix}-a8908_ci_amount`]: "over_25k"
              }
            ]
          }
        ]
      }
    },
    {
      id: `${prefix}-a8908_15_8_a`,
      type: "radio_group",
      eim: hasEim(`${prefix}_a8908_15_8_a`, fragment_params),
      title: `a) Canadian citizen or permanent resident? Child ${prefix.slice(-1)}`,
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
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: ["1", "2", "3", "4"].slice(Number(prefix.slice(-1)) - 1)
                        }
                      }
                    ]
                  },
                  {
                    [`${prefix}-a8908_ci`]: "yes"
                  }
                ]
              },
              {
                [`${prefix}-a8908_ci_amount`]: "over_25k"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_15_8_a` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_15_8_b`,
      type: "radio_group",
      eim: hasEim(`${prefix}_a8908_15_8_b`, fragment_params),
      title: "b) If 15.8",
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
                    $and: [
                      {
                        $and: [
                          {
                            [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                          },
                          {
                            [`${draft ? "draft-" : ""}policy-children_count`]: {
                              $in: ["1", "2", "3", "4"].slice(Number(prefix.slice(-1)) - 1)
                            }
                          }
                        ]
                      },
                      {
                        [`${prefix}-a8908_ci`]: "yes"
                      }
                    ]
                  },
                  {
                    [`${prefix}-a8908_ci_amount`]: "over_25k"
                  }
                ]
              },
              {
                [`${prefix}-a8908_15_8_a`]: "no"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_15_8_b` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_15_8_${prefix.replace("draft-", "")}_day_month`,
      type: "date_field",
      eim: hasEim(`${prefix}_a8908_15_8_${prefix.replace("draft-", "")}_day_month`, fragment_params),
      label: `Child ${prefix.slice(-1)}`,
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
                        $and: [
                          {
                            [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                          },
                          {
                            [`${draft ? "draft-" : ""}policy-children_count`]: {
                              $in: ["1", "2", "3", "4"].slice(Number(prefix.slice(-1)) - 1)
                            }
                          }
                        ]
                      },
                      {
                        [`${prefix}-a8908_ci`]: "yes"
                      }
                    ]
                  },
                  {
                    [`${prefix}-a8908_ci_amount`]: "over_25k"
                  }
                ]
              },
              {
                [`${prefix}-a8908_15_8_b`]: "yes"
              }
            ]
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid date",
        field_required: "Required"
      },
      title: "c) Date of application for permanent resident status",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_15_8_${prefix.replace("draft-", "")}_day_month` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_15_8_d_if_15_8`,
      type: "free_text_field",
      eim: hasEim(`${prefix}_a8908_15_8_d_if_15_8`, fragment_params),
      label: "d) If b) is no, provide the reason why the child hasn’t applied for permanent resident status",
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
                        $and: [
                          {
                            [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                          },
                          {
                            [`${draft ? "draft-" : ""}policy-children_count`]: {
                              $in: ["1", "2", "3", "4"].slice(Number(prefix.slice(-1)) - 1)
                            }
                          }
                        ]
                      },
                      {
                        [`${prefix}-a8908_ci`]: "yes"
                      }
                    ]
                  },
                  {
                    [`${prefix}-a8908_ci_amount`]: "over_25k"
                  }
                ]
              },
              {
                [`${prefix}-a8908_15_8_b`]: "no"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      title: "d) Reason the child hasn’t applied for permanent resident status",
      max_length: 84,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_15_8_d_if_15_8` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_in_canada_since_birth`,
      type: "radio_group",
      eim: hasEim(`${prefix}_a8908_in_canada_since_birth`, fragment_params),
      title: "Has the child lived in Canada since birth?",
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
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: ["1", "2", "3", "4"].slice(Number(prefix.slice(-1)) - 1)
                        }
                      }
                    ]
                  },
                  {
                    [`${prefix}-a8908_ci`]: "yes"
                  }
                ]
              },
              {
                [`${prefix}-a8908_ci_amount`]: "over_25k"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_in_canada_since_birth` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_years_in_canada`,
      type: "number_field",
      eim: hasEim(`${prefix}_a8908_years_in_canada`, fragment_params),
      label: "How long has the child lived in Canada? Years",
      min: 0,
      max: 18,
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
                        $and: [
                          {
                            [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                          },
                          {
                            [`${draft ? "draft-" : ""}policy-children_count`]: {
                              $in: ["1", "2", "3", "4"].slice(Number(prefix.slice(-1)) - 1)
                            }
                          }
                        ]
                      },
                      {
                        [`${prefix}-a8908_ci`]: "yes"
                      }
                    ]
                  },
                  {
                    [`${prefix}-a8908_ci_amount`]: "over_25k"
                  }
                ]
              },
              {
                [`${prefix}-a8908_in_canada_since_birth`]: "no"
              }
            ]
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid number",
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_years_in_canada` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_months_in_canada`,
      type: "number_field",
      eim: hasEim(`${prefix}_a8908_months_in_canada`, fragment_params),
      label: "If under a year, months",
      min: 0,
      max: 11,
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
                        $and: [
                          {
                            [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                          },
                          {
                            [`${draft ? "draft-" : ""}policy-children_count`]: {
                              $in: ["1", "2", "3", "4"].slice(Number(prefix.slice(-1)) - 1)
                            }
                          }
                        ]
                      },
                      {
                        [`${prefix}-a8908_ci`]: "yes"
                      }
                    ]
                  },
                  {
                    [`${prefix}-a8908_ci_amount`]: "over_25k"
                  }
                ]
              },
              {
                [`${prefix}-a8908_in_canada_since_birth`]: "no"
              }
            ]
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid number"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_months_in_canada` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_15_10`,
      type: "radio_group",
      eim: hasEim(`${prefix}_a8908_15_10`, fragment_params),
      title: "During the past 12 months, has the child travelled or lived, or is it intended that he or she travel or live in the next 12 months outside of Canada and the United States?",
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
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: ["1", "2", "3", "4"].slice(Number(prefix.slice(-1)) - 1)
                        }
                      }
                    ]
                  },
                  {
                    [`${prefix}-a8908_ci`]: "yes"
                  }
                ]
              },
              {
                [`${prefix}-a8908_ci_amount`]: "over_25k"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_15_10` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_15_10_details`,
      type: "free_text_field",
      eim: hasEim(`${prefix}_a8908_15_10_details`, fragment_params),
      label: "If yes, provide details",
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
                        $and: [
                          {
                            [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                          },
                          {
                            [`${draft ? "draft-" : ""}policy-children_count`]: {
                              $in: ["1", "2", "3", "4"].slice(Number(prefix.slice(-1)) - 1)
                            }
                          }
                        ]
                      },
                      {
                        [`${prefix}-a8908_ci`]: "yes"
                      }
                    ]
                  },
                  {
                    [`${prefix}-a8908_ci_amount`]: "over_25k"
                  }
                ]
              },
              {
                [`${prefix}-a8908_15_10`]: "yes"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_15_10_details` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_15_11`,
      type: "radio_group",
      eim: hasEim(`${prefix}_a8908_15_11`, fragment_params),
      title: "Have any applications for life or critical illness insurance ever been declined, postponed or modified in any way?",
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
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: ["1", "2", "3", "4"].slice(Number(prefix.slice(-1)) - 1)
                        }
                      }
                    ]
                  },
                  {
                    [`${prefix}-a8908_ci`]: "yes"
                  }
                ]
              },
              {
                [`${prefix}-a8908_ci_amount`]: "over_25k"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_15_11` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_15_11_details`,
      type: "free_text_field",
      eim: hasEim(`${prefix}_a8908_15_11_details`, fragment_params),
      label: "If yes, provide details",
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
                        $and: [
                          {
                            [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                          },
                          {
                            [`${draft ? "draft-" : ""}policy-children_count`]: {
                              $in: ["1", "2", "3", "4"].slice(Number(prefix.slice(-1)) - 1)
                            }
                          }
                        ]
                      },
                      {
                        [`${prefix}-a8908_ci`]: "yes"
                      }
                    ]
                  },
                  {
                    [`${prefix}-a8908_ci_amount`]: "over_25k"
                  }
                ]
              },
              {
                [`${prefix}-a8908_15_11`]: "yes"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 75,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_15_11_details` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_15_12_1`,
      type: "radio_group",
      eim: hasEim(`${prefix}_a8908_15_12_1`, fragment_params),
      title: `Child ${prefix.slice(-1)}`,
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
                    $and: [
                      {
                        $and: [
                          {
                            [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                          },
                          {
                            [`${draft ? "draft-" : ""}policy-children_count`]: {
                              $in: ["1", "2", "3", "4"].slice(Number(prefix.slice(-1)) - 1)
                            }
                          }
                        ]
                      },
                      {
                        [`${prefix}-a8908_ci`]: "yes"
                      }
                    ]
                  },
                  {
                    [`${prefix}-a8908_ci_amount`]: "over_25k"
                  }
                ]
              },
              {
                [`${prefix}-age_ifl`]: {
                  $gte: 16
                }
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_15_12_1` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_15_12_1_details`,
      type: "free_text_field",
      eim: hasEim(`${prefix}_a8908_15_12_1_details`, fragment_params),
      label: "If yes, product(s) used",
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
                                      $in: ["1", "2", "3", "4"].slice(Number(prefix.slice(-1)) - 1)
                                    }
                                  }
                                ]
                              },
                              {
                                [`${prefix}-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${prefix}-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      },
                      {
                        [`${prefix}-age_ifl`]: {
                          $gte: 16
                        }
                      }
                    ]
                  },
                  {
                    [`${prefix}-a8908_15_12_1`]: "yes"
                  }
                ]
              },
              {
                $and: [
                  {
                    $and: [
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
                                      $in: ["1", "2", "3", "4"].slice(Number(prefix.slice(-1)) - 1)
                                    }
                                  }
                                ]
                              },
                              {
                                [`${prefix}-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${prefix}-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      },
                      {
                        [`${prefix}-age_ifl`]: {
                          $gte: 16
                        }
                      }
                    ]
                  },
                  {
                    [`${prefix}-a8908_15_12_1`]: "yes"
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
      max_length: 84,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_15_12_1_details` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_15_12_number_used`,
      type: "free_text_field",
      eim: hasEim(`${prefix}_a8908_15_12_number_used`, fragment_params),
      label: "Number used",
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
                                      $in: ["1", "2", "3", "4"].slice(Number(prefix.slice(-1)) - 1)
                                    }
                                  }
                                ]
                              },
                              {
                                [`${prefix}-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${prefix}-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      },
                      {
                        [`${prefix}-age_ifl`]: {
                          $gte: 16
                        }
                      }
                    ]
                  },
                  {
                    [`${prefix}-a8908_15_12_1`]: "yes"
                  }
                ]
              },
              {
                $and: [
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
                                  $in: ["1", "2", "3", "4"].slice(Number(prefix.slice(-1)) - 1)
                                }
                              }
                            ]
                          },
                          {
                            [`${prefix}-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${prefix}-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    [`${prefix}-age_ifl`]: {
                      $gte: 16
                    }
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
      max_length: 6,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_15_12_number_used` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_15_12_2`,
      type: "radio_group",
      eim: hasEim(`${prefix}_a8908_15_12_2`, fragment_params),
      title: "Frequency of use per:",
      options: [
        {
          value: "day",
          label: "Day"
        },
        {
          value: "week",
          label: "Week"
        },
        {
          value: "month",
          label: "Month"
        },
        {
          value: "year",
          label: "Year"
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
                    $and: [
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
                                      $in: ["1", "2", "3", "4"].slice(Number(prefix.slice(-1)) - 1)
                                    }
                                  }
                                ]
                              },
                              {
                                [`${prefix}-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${prefix}-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      },
                      {
                        [`${prefix}-age_ifl`]: {
                          $gte: 16
                        }
                      }
                    ]
                  },
                  {
                    [`${prefix}-a8908_15_12_1`]: "yes"
                  }
                ]
              },
              {
                $and: [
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
                                  $in: ["1", "2", "3", "4"].slice(Number(prefix.slice(-1)) - 1)
                                }
                              }
                            ]
                          },
                          {
                            [`${prefix}-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${prefix}-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    [`${prefix}-age_ifl`]: {
                      $gte: 16
                    }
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_15_12_2` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_15_12_date_last_used_day`,
      type: "date_field",
      eim: hasEim(`${prefix}_a8908_15_12_date_last_used_day`, fragment_params),
      label: "Date last used",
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
                                      $in: ["1", "2", "3", "4"].slice(Number(prefix.slice(-1)) - 1)
                                    }
                                  }
                                ]
                              },
                              {
                                [`${prefix}-a8908_ci`]: "yes"
                              }
                            ]
                          },
                          {
                            [`${prefix}-a8908_ci_amount`]: "over_25k"
                          }
                        ]
                      },
                      {
                        [`${prefix}-age_ifl`]: {
                          $gte: 16
                        }
                      }
                    ]
                  },
                  {
                    [`${prefix}-a8908_15_12_1`]: "yes"
                  }
                ]
              },
              {
                $and: [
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
                                  $in: ["1", "2", "3", "4"].slice(Number(prefix.slice(-1)) - 1)
                                }
                              }
                            ]
                          },
                          {
                            [`${prefix}-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${prefix}-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    [`${prefix}-age_ifl`]: {
                      $gte: 16
                    }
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_15_12_date_last_used_day` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_15_13`,
      type: "radio_group",
      eim: hasEim(`${prefix}_a8908_15_13`, fragment_params),
      title: "Does the child drink alcoholic beverages? One drink equals: • 341 ml (12 oz) beer, cider, cooler, or ready-to-drink • 142 ml (5 oz) glass of wine or • 43 ml (1.5 oz) shot of spirits (vodka, rum, whisky, gin, etc.)",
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
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: ["1", "2", "3", "4"].slice(Number(prefix.slice(-1)) - 1)
                        }
                      }
                    ]
                  },
                  {
                    [`${prefix}-a8908_ci`]: "yes"
                  }
                ]
              },
              {
                [`${prefix}-a8908_ci_amount`]: "over_25k"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_15_13` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_15_13_wine_one_drink_equals`,
      type: "free_text_field",
      eim: hasEim(`${prefix}_a8908_15_13_wine_one_drink_equals`, fragment_params),
      label: "Wine: One drink equals: 142 ml (5 oz) glass of wine",
      required: false,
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
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: ["1", "2", "3", "4"].slice(Number(prefix.slice(-1)) - 1)
                                }
                              }
                            ]
                          },
                          {
                            [`${prefix}-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${prefix}-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    [`${prefix}-a8908_15_13`]: "yes"
                  }
                ]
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
                              $in: ["1", "2", "3", "4"].slice(Number(prefix.slice(-1)) - 1)
                            }
                          }
                        ]
                      },
                      {
                        [`${prefix}-a8908_ci`]: "yes"
                      }
                    ]
                  },
                  {
                    [`${prefix}-a8908_ci_amount`]: "over_25k"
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
      max_length: 6,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_15_13_wine_one_drink_equals` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_15_13_beer_one_drink_equals`,
      type: "free_text_field",
      eim: hasEim(`${prefix}_a8908_15_13_beer_one_drink_equals`, fragment_params),
      label: "Beer: One drink equals: 341 ml (12 oz) beer, cider, cooler, or ready-to-drink",
      required: false,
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
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: ["1", "2", "3", "4"].slice(Number(prefix.slice(-1)) - 1)
                                }
                              }
                            ]
                          },
                          {
                            [`${prefix}-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${prefix}-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    [`${prefix}-a8908_15_13`]: "yes"
                  }
                ]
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
                              $in: ["1", "2", "3", "4"].slice(Number(prefix.slice(-1)) - 1)
                            }
                          }
                        ]
                      },
                      {
                        [`${prefix}-a8908_ci`]: "yes"
                      }
                    ]
                  },
                  {
                    [`${prefix}-a8908_ci_amount`]: "over_25k"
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
      max_length: 6,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_15_13_beer_one_drink_equals` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_15_13_spirits_one_drink_equals`,
      type: "free_text_field",
      eim: hasEim(`${prefix}_a8908_15_13_spirits_one_drink_equals`, fragment_params),
      label: "Spirits: One drink equals: 43 ml (1.5 oz) shot of spirits (vodka, rum, whisky, gin, etc.)",
      required: false,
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
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: ["1", "2", "3", "4"].slice(Number(prefix.slice(-1)) - 1)
                                }
                              }
                            ]
                          },
                          {
                            [`${prefix}-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${prefix}-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    [`${prefix}-a8908_15_13`]: "yes"
                  }
                ]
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
                              $in: ["1", "2", "3", "4"].slice(Number(prefix.slice(-1)) - 1)
                            }
                          }
                        ]
                      },
                      {
                        [`${prefix}-a8908_ci`]: "yes"
                      }
                    ]
                  },
                  {
                    [`${prefix}-a8908_ci_amount`]: "over_25k"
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
      max_length: 6,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_15_13_spirits_one_drink_equals` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_15_14`,
      type: "radio_group",
      eim: hasEim(`${prefix}_a8908_15_14`, fragment_params),
      title: "Whether or not prescribed by a healthcare provider, has the child ever used any sedative, stimulant, tranquilizer, hallucinogen, narcotic or any drug such as cannabis, cocaine, amphetamines or barbiturates?",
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
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: ["1", "2", "3", "4"].slice(Number(prefix.slice(-1)) - 1)
                        }
                      }
                    ]
                  },
                  {
                    [`${prefix}-a8908_ci`]: "yes"
                  }
                ]
              },
              {
                [`${prefix}-a8908_ci_amount`]: "over_25k"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_15_14` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_15_14_details`,
      type: "free_text_field",
      eim: hasEim(`${prefix}_a8908_15_14_details`, fragment_params),
      label: "If yes, provide details",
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
                        $and: [
                          {
                            [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                          },
                          {
                            [`${draft ? "draft-" : ""}policy-children_count`]: {
                              $in: ["1", "2", "3", "4"].slice(Number(prefix.slice(-1)) - 1)
                            }
                          }
                        ]
                      },
                      {
                        [`${prefix}-a8908_ci`]: "yes"
                      }
                    ]
                  },
                  {
                    [`${prefix}-a8908_ci_amount`]: "over_25k"
                  }
                ]
              },
              {
                [`${prefix}-a8908_15_14`]: "yes"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 75,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_15_14_details` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_15_15_1`,
      type: "radio_group",
      eim: hasEim(`${prefix}_a8908_15_15_1`, fragment_params),
      title: `Child ${prefix.slice(-1)}`,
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
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: ["1", "2", "3", "4"].slice(Number(prefix.slice(-1)) - 1)
                        }
                      }
                    ]
                  },
                  {
                    [`${prefix}-a8908_ci`]: "yes"
                  }
                ]
              },
              {
                [`${prefix}-a8908_ci_amount`]: "over_25k"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_15_15_1` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_15_15_2`,
      type: "radio_group",
      eim: hasEim(`${prefix}_a8908_15_15_2`, fragment_params),
      title: "If yes, check one and provide details: Alcohol Drug abuse Child 2",
      options: [
        {
          value: "alcohol",
          label: "Alcohol"
        },
        {
          value: "drug_abuse",
          label: "Drug abuse"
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
                                  $in: ["1", "2", "3", "4"].slice(Number(prefix.slice(-1)) - 1)
                                }
                              }
                            ]
                          },
                          {
                            [`${prefix}-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${prefix}-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    [`${prefix}-a8908_15_15_1`]: "yes"
                  }
                ]
              },
              {
                $and: [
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
                                  $in: ["1", "2", "3", "4"].slice(Number(prefix.slice(-1)) - 1)
                                }
                              }
                            ]
                          },
                          {
                            [`${prefix}-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${prefix}-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    [`${prefix}-a8908_15_15_1`]: "yes"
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_15_15_2` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_15_15_details`,
      type: "free_text_field",
      eim: hasEim(`${prefix}_a8908_15_15_details`, fragment_params),
      label: "Details",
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
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: ["1", "2", "3", "4"].slice(Number(prefix.slice(-1)) - 1)
                                }
                              }
                            ]
                          },
                          {
                            [`${prefix}-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${prefix}-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    [`${prefix}-a8908_15_15_1`]: "yes"
                  }
                ]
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
                              $in: ["1", "2", "3", "4"].slice(Number(prefix.slice(-1)) - 1)
                            }
                          }
                        ]
                      },
                      {
                        [`${prefix}-a8908_ci`]: "yes"
                      }
                    ]
                  },
                  {
                    [`${prefix}-a8908_ci_amount`]: "over_25k"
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
      max_length: 81,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_15_15_details` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_15_16`,
      type: "radio_group",
      eim: hasEim(`${prefix}_a8908_15_16`, fragment_params),
      title: "During the past 3 years, has the child participated in motor or other vehicle racing, parachute-jumping, hang-gliding, scuba-diving, martial arts, mountain climbing or other hazardous sports or avocation? Are any of these activities contemplated?",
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
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: ["1", "2", "3", "4"].slice(Number(prefix.slice(-1)) - 1)
                        }
                      }
                    ]
                  },
                  {
                    [`${prefix}-a8908_ci`]: "yes"
                  }
                ]
              },
              {
                [`${prefix}-a8908_ci_amount`]: "over_25k"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_15_16` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_15_16_details`,
      type: "free_text_field",
      eim: hasEim(`${prefix}_a8908_15_16_details`, fragment_params),
      label: "If yes, provide details",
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
                        $and: [
                          {
                            [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                          },
                          {
                            [`${draft ? "draft-" : ""}policy-children_count`]: {
                              $in: ["1", "2", "3", "4"].slice(Number(prefix.slice(-1)) - 1)
                            }
                          }
                        ]
                      },
                      {
                        [`${prefix}-a8908_ci`]: "yes"
                      }
                    ]
                  },
                  {
                    [`${prefix}-a8908_ci_amount`]: "over_25k"
                  }
                ]
              },
              {
                [`${prefix}-a8908_15_16`]: "yes"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 75,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_15_16_details` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_15_17`,
      type: "radio_group",
      eim: hasEim(`${prefix}_a8908_15_17`, fragment_params),
      title: "If the child is within the legal driving age, has he or she ever been convicted of, or has he or she been charged with any moving traffic violation(s), or has their driver’s licence been under suspension or revoked?",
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
                    $and: [
                      {
                        $and: [
                          {
                            [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                          },
                          {
                            [`${draft ? "draft-" : ""}policy-children_count`]: {
                              $in: ["1", "2", "3", "4"].slice(Number(prefix.slice(-1)) - 1)
                            }
                          }
                        ]
                      },
                      {
                        [`${prefix}-a8908_ci`]: "yes"
                      }
                    ]
                  },
                  {
                    [`${prefix}-a8908_ci_amount`]: "over_25k"
                  }
                ]
              },
              {
                [`${prefix}-age_ifl`]: {
                  $gte: 16
                }
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_15_17` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_15_17_details`,
      type: "free_text_field",
      eim: hasEim(`${prefix}_a8908_15_17_details`, fragment_params),
      label: "If yes, provide details and driver’s licence number",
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
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: ["1", "2", "3", "4"].slice(Number(prefix.slice(-1)) - 1)
                                }
                              }
                            ]
                          },
                          {
                            [`${prefix}-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${prefix}-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    [`${prefix}-age_ifl`]: {
                      $gte: 16
                    }
                  }
                ]
              },
              {
                [`${prefix}-a8908_15_17`]: "yes"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 75,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_15_17_details` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_15_18_${prefix.replace("draft-", "")}_healthcare_provider`,
      type: "free_text_field",
      eim: hasEim(`${prefix}_a8908_15_18_${prefix.replace("draft-", "")}_healthcare_provider`, fragment_params),
      label: `Child ${prefix.slice(-1)}: Healthcare provider or clinic name and address`,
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
                          $in: ["1", "2", "3", "4"].slice(Number(prefix.slice(-1)) - 1)
                        }
                      }
                    ]
                  },
                  {
                    [`${prefix}-a8908_ci`]: "yes"
                  }
                ]
              },
              {
                [`${prefix}-a8908_ci_amount`]: "over_25k"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 84,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_15_18_${prefix.replace("draft-", "")}_healthcare_provider` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_15_18_provide_date_last_consulted`,
      type: "free_text_field",
      eim: hasEim(`${prefix}_a8908_15_18_provide_date_last_consulted`, fragment_params),
      label: "Provide date last consulted (month/year), reason, diagnosis, treatment and results",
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
                          $in: ["1", "2", "3", "4"].slice(Number(prefix.slice(-1)) - 1)
                        }
                      }
                    ]
                  },
                  {
                    [`${prefix}-a8908_ci`]: "yes"
                  }
                ]
              },
              {
                [`${prefix}-a8908_ci_amount`]: "over_25k"
              }
            ]
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid value",
        field_required: "Required"
      },
      title: "Date last consulted (month/year), reason, diagnosis, treatment and results",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_15_18_provide_date_last_consulted` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_15_units`,
      type: "radio_group",
      eim: hasEim(`${prefix}_a8908_15_units`, fragment_params),
      title: `Child ${prefix.slice(-1)}: how would you like to give the child’s actual height and weight (not estimated)?`,
      options: [
        {
          value: "imperial",
          label: "Feet, inches and pounds"
        },
        {
          value: "metric",
          label: "Centimetres and kilograms"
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
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: ["1", "2", "3", "4"].slice(Number(prefix.slice(-1)) - 1)
                        }
                      }
                    ]
                  },
                  {
                    [`${prefix}-a8908_ci`]: "yes"
                  }
                ]
              },
              {
                [`${prefix}-a8908_ci_amount`]: "over_25k"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_15_units` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_15_height_feet`,
      type: "number_field",
      eim: hasEim(`${prefix}_a8908_15_height_feet`, fragment_params),
      label: "Height: feet",
      min: 0,
      max: 8,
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
                        $and: [
                          {
                            [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                          },
                          {
                            [`${draft ? "draft-" : ""}policy-children_count`]: {
                              $in: ["1", "2", "3", "4"].slice(Number(prefix.slice(-1)) - 1)
                            }
                          }
                        ]
                      },
                      {
                        [`${prefix}-a8908_ci`]: "yes"
                      }
                    ]
                  },
                  {
                    [`${prefix}-a8908_ci_amount`]: "over_25k"
                  }
                ]
              },
              {
                [`${prefix}-a8908_15_units`]: "imperial"
              }
            ]
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid number",
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_15_height_feet` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_15_height_inches`,
      type: "number_field",
      eim: hasEim(`${prefix}_a8908_15_height_inches`, fragment_params),
      label: "Height: inches",
      min: 0,
      max: 11,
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
                        $and: [
                          {
                            [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                          },
                          {
                            [`${draft ? "draft-" : ""}policy-children_count`]: {
                              $in: ["1", "2", "3", "4"].slice(Number(prefix.slice(-1)) - 1)
                            }
                          }
                        ]
                      },
                      {
                        [`${prefix}-a8908_ci`]: "yes"
                      }
                    ]
                  },
                  {
                    [`${prefix}-a8908_ci_amount`]: "over_25k"
                  }
                ]
              },
              {
                [`${prefix}-a8908_15_units`]: "imperial"
              }
            ]
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid number",
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_15_height_inches` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_15_height_cm`,
      type: "number_field",
      eim: hasEim(`${prefix}_a8908_15_height_cm`, fragment_params),
      label: "Height: centimetres",
      min: 0,
      max: 230,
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
                        $and: [
                          {
                            [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                          },
                          {
                            [`${draft ? "draft-" : ""}policy-children_count`]: {
                              $in: ["1", "2", "3", "4"].slice(Number(prefix.slice(-1)) - 1)
                            }
                          }
                        ]
                      },
                      {
                        [`${prefix}-a8908_ci`]: "yes"
                      }
                    ]
                  },
                  {
                    [`${prefix}-a8908_ci_amount`]: "over_25k"
                  }
                ]
              },
              {
                [`${prefix}-a8908_15_units`]: "metric"
              }
            ]
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid number",
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_15_height_cm` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_15_weight_lb`,
      type: "number_field",
      eim: hasEim(`${prefix}_a8908_15_weight_lb`, fragment_params),
      label: "Weight: pounds",
      min: 0,
      max: 600,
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
                        $and: [
                          {
                            [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                          },
                          {
                            [`${draft ? "draft-" : ""}policy-children_count`]: {
                              $in: ["1", "2", "3", "4"].slice(Number(prefix.slice(-1)) - 1)
                            }
                          }
                        ]
                      },
                      {
                        [`${prefix}-a8908_ci`]: "yes"
                      }
                    ]
                  },
                  {
                    [`${prefix}-a8908_ci_amount`]: "over_25k"
                  }
                ]
              },
              {
                [`${prefix}-a8908_15_units`]: "imperial"
              }
            ]
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid number",
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_15_weight_lb` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_15_weight_kg`,
      type: "number_field",
      eim: hasEim(`${prefix}_a8908_15_weight_kg`, fragment_params),
      label: "Weight: kilograms",
      min: 0,
      max: 300,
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
                        $and: [
                          {
                            [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                          },
                          {
                            [`${draft ? "draft-" : ""}policy-children_count`]: {
                              $in: ["1", "2", "3", "4"].slice(Number(prefix.slice(-1)) - 1)
                            }
                          }
                        ]
                      },
                      {
                        [`${prefix}-a8908_ci`]: "yes"
                      }
                    ]
                  },
                  {
                    [`${prefix}-a8908_ci_amount`]: "over_25k"
                  }
                ]
              },
              {
                [`${prefix}-a8908_15_units`]: "metric"
              }
            ]
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid number",
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_15_weight_kg` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_15_weight_loss`,
      type: "radio_group",
      eim: hasEim(`${prefix}_a8908_15_weight_loss`, fragment_params),
      title: "Within the past 12 months, has the child had a weight loss of more than 10 pounds (4.5 kilograms)?",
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
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: ["1", "2", "3", "4"].slice(Number(prefix.slice(-1)) - 1)
                        }
                      }
                    ]
                  },
                  {
                    [`${prefix}-a8908_ci`]: "yes"
                  }
                ]
              },
              {
                [`${prefix}-a8908_ci_amount`]: "over_25k"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_15_weight_loss` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_15_weight_loss_details`,
      type: "free_text_field",
      eim: hasEim(`${prefix}_a8908_15_weight_loss_details`, fragment_params),
      label: "If yes, amount and reason",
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
                        $and: [
                          {
                            [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                          },
                          {
                            [`${draft ? "draft-" : ""}policy-children_count`]: {
                              $in: ["1", "2", "3", "4"].slice(Number(prefix.slice(-1)) - 1)
                            }
                          }
                        ]
                      },
                      {
                        [`${prefix}-a8908_ci`]: "yes"
                      }
                    ]
                  },
                  {
                    [`${prefix}-a8908_ci_amount`]: "over_25k"
                  }
                ]
              },
              {
                [`${prefix}-a8908_15_weight_loss`]: "yes"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 75,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_15_weight_loss_details` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_15_22_1`,
      type: "radio_group",
      eim: hasEim(`${prefix}_a8908_15_22_1`, fragment_params),
      title: `If the child is less than one year old, was the child born premature by more than 4 weeks? Child ${prefix.slice(-1)}`,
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
                    $and: [
                      {
                        $and: [
                          {
                            [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                          },
                          {
                            [`${draft ? "draft-" : ""}policy-children_count`]: {
                              $in: ["1", "2", "3", "4"].slice(Number(prefix.slice(-1)) - 1)
                            }
                          }
                        ]
                      },
                      {
                        [`${prefix}-a8908_ci`]: "yes"
                      }
                    ]
                  },
                  {
                    [`${prefix}-a8908_ci_amount`]: "over_25k"
                  }
                ]
              },
              {
                [`${prefix}-age_ifl`]: {
                  $lt: 1
                }
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_15_22_1` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_15_22_1_details`,
      type: "free_text_field",
      eim: hasEim(`${prefix}_a8908_15_22_1_details`, fragment_params),
      label: "If yes, provide details",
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
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: ["1", "2", "3", "4"].slice(Number(prefix.slice(-1)) - 1)
                                }
                              }
                            ]
                          },
                          {
                            [`${prefix}-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${prefix}-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    [`${prefix}-age_ifl`]: {
                      $lt: 1
                    }
                  }
                ]
              },
              {
                [`${prefix}-a8908_15_22_1`]: "yes"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 75,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_15_22_1_details` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_15_22_2`,
      type: "radio_group",
      eim: hasEim(`${prefix}_a8908_15_22_2`, fragment_params),
      title: `If the child is less than one year old, was the child born premature by more than 4 weeks? Child ${prefix.slice(-1)}`,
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
                    $and: [
                      {
                        $and: [
                          {
                            [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                          },
                          {
                            [`${draft ? "draft-" : ""}policy-children_count`]: {
                              $in: ["1", "2", "3", "4"].slice(Number(prefix.slice(-1)) - 1)
                            }
                          }
                        ]
                      },
                      {
                        [`${prefix}-a8908_ci`]: "yes"
                      }
                    ]
                  },
                  {
                    [`${prefix}-a8908_ci_amount`]: "over_25k"
                  }
                ]
              },
              {
                [`${prefix}-age_ifl`]: {
                  $lt: 1
                }
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_15_22_2` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_15_22_2_details`,
      type: "free_text_field",
      eim: hasEim(`${prefix}_a8908_15_22_2_details`, fragment_params),
      label: "If yes, provide details",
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
                        $and: [
                          {
                            $and: [
                              {
                                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                              },
                              {
                                [`${draft ? "draft-" : ""}policy-children_count`]: {
                                  $in: ["1", "2", "3", "4"].slice(Number(prefix.slice(-1)) - 1)
                                }
                              }
                            ]
                          },
                          {
                            [`${prefix}-a8908_ci`]: "yes"
                          }
                        ]
                      },
                      {
                        [`${prefix}-a8908_ci_amount`]: "over_25k"
                      }
                    ]
                  },
                  {
                    [`${prefix}-age_ifl`]: {
                      $lt: 1
                    }
                  }
                ]
              },
              {
                [`${prefix}-a8908_15_22_2`]: "yes"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 75,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_15_22_2_details` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_15_23_1`,
      type: "radio_group",
      eim: hasEim(`${prefix}_a8908_15_23_1`, fragment_params),
      title: "Has the child ever been treated for or had any known indication of any of the following conditions? (If yes, give details under More details for yes answers.) a) Coma, Epilepsy, Head or brain injuries, Loss of consciousness, Meningitis, Seizure or stroke, Any other disease or disorder of the brain or nervous system",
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
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: ["1", "2", "3", "4"].slice(Number(prefix.slice(-1)) - 1)
                        }
                      }
                    ]
                  },
                  {
                    [`${prefix}-a8908_ci`]: "yes"
                  }
                ]
              },
              {
                [`${prefix}-a8908_ci_amount`]: "over_25k"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_15_23_1` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_15_23_2`,
      type: "radio_group",
      eim: hasEim(`${prefix}_a8908_15_23_2`, fragment_params),
      title: "b) Asthma, Chronic cough, Cystic fibrosis, Persistent fever, Any other disease or disorder of the lung or respiratory system",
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
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: ["1", "2", "3", "4"].slice(Number(prefix.slice(-1)) - 1)
                        }
                      }
                    ]
                  },
                  {
                    [`${prefix}-a8908_ci`]: "yes"
                  }
                ]
              },
              {
                [`${prefix}-a8908_ci_amount`]: "over_25k"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_15_23_2` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_15_23_3`,
      type: "radio_group",
      eim: hasEim(`${prefix}_a8908_15_23_3`, fragment_params),
      title: "c) Heart murmur, Irregular heart beat, Investigation for high blood pressure, Any other disease or disorder of the heart",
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
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: ["1", "2", "3", "4"].slice(Number(prefix.slice(-1)) - 1)
                        }
                      }
                    ]
                  },
                  {
                    [`${prefix}-a8908_ci`]: "yes"
                  }
                ]
              },
              {
                [`${prefix}-a8908_ci_amount`]: "over_25k"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_15_23_3` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_15_23_4`,
      type: "radio_group",
      eim: hasEim(`${prefix}_a8908_15_23_4`, fragment_params),
      title: "d) Disease or disorder of the kidney, Disease or disorder of the urinary tract or bladder",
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
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: ["1", "2", "3", "4"].slice(Number(prefix.slice(-1)) - 1)
                        }
                      }
                    ]
                  },
                  {
                    [`${prefix}-a8908_ci`]: "yes"
                  }
                ]
              },
              {
                [`${prefix}-a8908_ci_amount`]: "over_25k"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_15_23_4` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_15_23_5`,
      type: "radio_group",
      eim: hasEim(`${prefix}_a8908_15_23_5`, fragment_params),
      title: "e) Diabetes, Thyroid, adrenal or pituitary gland disorder, Abnormal blood sugar, Any other disease or disorder of the endocrine system, blood or glands",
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
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: ["1", "2", "3", "4"].slice(Number(prefix.slice(-1)) - 1)
                        }
                      }
                    ]
                  },
                  {
                    [`${prefix}-a8908_ci`]: "yes"
                  }
                ]
              },
              {
                [`${prefix}-a8908_ci_amount`]: "over_25k"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_15_23_5` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_15_23_6`,
      type: "radio_group",
      eim: hasEim(`${prefix}_a8908_15_23_6`, fragment_params),
      title: "f) Arthritis, Polio, Any other disease or disorder of the muscles, joints, limbs or spine",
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
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: ["1", "2", "3", "4"].slice(Number(prefix.slice(-1)) - 1)
                        }
                      }
                    ]
                  },
                  {
                    [`${prefix}-a8908_ci`]: "yes"
                  }
                ]
              },
              {
                [`${prefix}-a8908_ci_amount`]: "over_25k"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_15_23_6` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_15_23_7`,
      type: "radio_group",
      eim: hasEim(`${prefix}_a8908_15_23_7`, fragment_params),
      title: "g) Acquired immunodeficiency syndrome (AIDS), Tested positive for HIV, the virus that causes AIDS, Any other disease or disorder of the immune system",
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
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: ["1", "2", "3", "4"].slice(Number(prefix.slice(-1)) - 1)
                        }
                      }
                    ]
                  },
                  {
                    [`${prefix}-a8908_ci`]: "yes"
                  }
                ]
              },
              {
                [`${prefix}-a8908_ci_amount`]: "over_25k"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_15_23_7` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_15_23_8`,
      type: "radio_group",
      eim: hasEim(`${prefix}_a8908_15_23_8`, fragment_params),
      title: "h) Loss of speech, Loss of hearing, Blindness, Any other disease or disorder of the eye or ear, Any other disease or disorder of the nose, throat or mouth",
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
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: ["1", "2", "3", "4"].slice(Number(prefix.slice(-1)) - 1)
                        }
                      }
                    ]
                  },
                  {
                    [`${prefix}-a8908_ci`]: "yes"
                  }
                ]
              },
              {
                [`${prefix}-a8908_ci_amount`]: "over_25k"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_15_23_8` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_15_23_9`,
      type: "radio_group",
      eim: hasEim(`${prefix}_a8908_15_23_9`, fragment_params),
      title: "i) Cancer, Cyst, Tumour, Growth, Lesion, Polyp, Mole, Dysplastic nevus syndrome, Or lump of any type",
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
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: ["1", "2", "3", "4"].slice(Number(prefix.slice(-1)) - 1)
                        }
                      }
                    ]
                  },
                  {
                    [`${prefix}-a8908_ci`]: "yes"
                  }
                ]
              },
              {
                [`${prefix}-a8908_ci_amount`]: "over_25k"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_15_23_9` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_15_23_10`,
      type: "radio_group",
      eim: hasEim(`${prefix}_a8908_15_23_10`, fragment_params),
      title: "j) Hemophilia, Leukemia, Persistent anemia, Any other disease or disorder of the blood or circulatory system",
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
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: ["1", "2", "3", "4"].slice(Number(prefix.slice(-1)) - 1)
                        }
                      }
                    ]
                  },
                  {
                    [`${prefix}-a8908_ci`]: "yes"
                  }
                ]
              },
              {
                [`${prefix}-a8908_ci_amount`]: "over_25k"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_15_23_10` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_15_23_11`,
      type: "radio_group",
      eim: hasEim(`${prefix}_a8908_15_23_11`, fragment_params),
      title: "k) Liver disease, Celiac disease, Hepatitis, Chronic diarrhea, Inflammatory bowel disease, Any other disease or disorder of the gastrointestinal or digestive tract",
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
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: ["1", "2", "3", "4"].slice(Number(prefix.slice(-1)) - 1)
                        }
                      }
                    ]
                  },
                  {
                    [`${prefix}-a8908_ci`]: "yes"
                  }
                ]
              },
              {
                [`${prefix}-a8908_ci_amount`]: "over_25k"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_15_23_11` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_15_23_12`,
      type: "radio_group",
      eim: hasEim(`${prefix}_a8908_15_23_12`, fragment_params),
      title: "l) Cerebral palsy, Congenital abnormality, Down syndrome, Multiple sclerosis, Muscular dystrophy, Any hereditary disorder or any other motor neuron disease  15. Personal/medical information for proposed insured children (continued)",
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
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: ["1", "2", "3", "4"].slice(Number(prefix.slice(-1)) - 1)
                        }
                      }
                    ]
                  },
                  {
                    [`${prefix}-a8908_ci`]: "yes"
                  }
                ]
              },
              {
                [`${prefix}-a8908_ci_amount`]: "over_25k"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_15_23_12` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_15_24`,
      type: "radio_group",
      eim: hasEim(`${prefix}_a8908_15_24`, fragment_params),
      title: "Has the child ever received treatment or counselling for psychiatric disorder(s) including anxiety, depression, attention deficit hyperactivity disorder, developmental delay (mental or physical), intellectual disability, autism or mental or nervous illness?",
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
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: ["1", "2", "3", "4"].slice(Number(prefix.slice(-1)) - 1)
                        }
                      }
                    ]
                  },
                  {
                    [`${prefix}-a8908_ci`]: "yes"
                  }
                ]
              },
              {
                [`${prefix}-a8908_ci_amount`]: "over_25k"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_15_24` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_15_24_details`,
      type: "free_text_field",
      eim: hasEim(`${prefix}_a8908_15_24_details`, fragment_params),
      label: "If yes, provide details",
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
                        $and: [
                          {
                            [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                          },
                          {
                            [`${draft ? "draft-" : ""}policy-children_count`]: {
                              $in: ["1", "2", "3", "4"].slice(Number(prefix.slice(-1)) - 1)
                            }
                          }
                        ]
                      },
                      {
                        [`${prefix}-a8908_ci`]: "yes"
                      }
                    ]
                  },
                  {
                    [`${prefix}-a8908_ci_amount`]: "over_25k"
                  }
                ]
              },
              {
                [`${prefix}-a8908_15_24`]: "yes"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 75,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_15_24_details` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_15_25`,
      type: "radio_group",
      eim: hasEim(`${prefix}_a8908_15_25`, fragment_params),
      title: "Other than previously disclosed, has the child ever had an electrocardiogram, X-ray, ultrasound, blood test(s), or other diagnostic test(s), or been a patient in a hospital, clinic, or healthcare facility, or been advised to have any diagnostic test(s) or surgery which have not been completed?",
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
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: ["1", "2", "3", "4"].slice(Number(prefix.slice(-1)) - 1)
                        }
                      }
                    ]
                  },
                  {
                    [`${prefix}-a8908_ci`]: "yes"
                  }
                ]
              },
              {
                [`${prefix}-a8908_ci_amount`]: "over_25k"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_15_25` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_15_25_details`,
      type: "free_text_field",
      eim: hasEim(`${prefix}_a8908_15_25_details`, fragment_params),
      label: "If yes, provide details",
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
                        $and: [
                          {
                            [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                          },
                          {
                            [`${draft ? "draft-" : ""}policy-children_count`]: {
                              $in: ["1", "2", "3", "4"].slice(Number(prefix.slice(-1)) - 1)
                            }
                          }
                        ]
                      },
                      {
                        [`${prefix}-a8908_ci`]: "yes"
                      }
                    ]
                  },
                  {
                    [`${prefix}-a8908_ci_amount`]: "over_25k"
                  }
                ]
              },
              {
                [`${prefix}-a8908_15_25`]: "yes"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 75,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_15_25_details` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_15_26`,
      type: "radio_group",
      eim: hasEim(`${prefix}_a8908_15_26`, fragment_params),
      title: "Does the child now have any disability, disease or health problem or is the child under treatment by medicine, diet or other means not mentioned elsewhere in this application?",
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
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: ["1", "2", "3", "4"].slice(Number(prefix.slice(-1)) - 1)
                        }
                      }
                    ]
                  },
                  {
                    [`${prefix}-a8908_ci`]: "yes"
                  }
                ]
              },
              {
                [`${prefix}-a8908_ci_amount`]: "over_25k"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_15_26` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_15_26_details`,
      type: "free_text_field",
      eim: hasEim(`${prefix}_a8908_15_26_details`, fragment_params),
      label: "If yes, provide details",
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
                        $and: [
                          {
                            [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                          },
                          {
                            [`${draft ? "draft-" : ""}policy-children_count`]: {
                              $in: ["1", "2", "3", "4"].slice(Number(prefix.slice(-1)) - 1)
                            }
                          }
                        ]
                      },
                      {
                        [`${prefix}-a8908_ci`]: "yes"
                      }
                    ]
                  },
                  {
                    [`${prefix}-a8908_ci_amount`]: "over_25k"
                  }
                ]
              },
              {
                [`${prefix}-a8908_15_26`]: "yes"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 75,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_15_26_details` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_15_27`,
      type: "radio_group",
      eim: hasEim(`${prefix}_a8908_15_27`, fragment_params),
      title: "Other than previously disclosed, within the past 12 months, has the child been ill for more than 10 consecutive days or been hospitalized for more than 7 days?",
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
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: ["1", "2", "3", "4"].slice(Number(prefix.slice(-1)) - 1)
                        }
                      }
                    ]
                  },
                  {
                    [`${prefix}-a8908_ci`]: "yes"
                  }
                ]
              },
              {
                [`${prefix}-a8908_ci_amount`]: "over_25k"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_15_27` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_15_27_details`,
      type: "free_text_field",
      eim: hasEim(`${prefix}_a8908_15_27_details`, fragment_params),
      label: "If yes, provide details",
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
                        $and: [
                          {
                            [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                          },
                          {
                            [`${draft ? "draft-" : ""}policy-children_count`]: {
                              $in: ["1", "2", "3", "4"].slice(Number(prefix.slice(-1)) - 1)
                            }
                          }
                        ]
                      },
                      {
                        [`${prefix}-a8908_ci`]: "yes"
                      }
                    ]
                  },
                  {
                    [`${prefix}-a8908_ci_amount`]: "over_25k"
                  }
                ]
              },
              {
                [`${prefix}-a8908_15_27`]: "yes"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 75,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_15_27_details` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_15_28`,
      type: "radio_group",
      eim: hasEim(`${prefix}_a8908_15_28`, fragment_params),
      title: "Other than previously disclosed, is there any reason to believe the child may not be in good health and not free from symptoms, disease, or disorder?",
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
                    $and: [
                      {
                        [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                      },
                      {
                        [`${draft ? "draft-" : ""}policy-children_count`]: {
                          $in: ["1", "2", "3", "4"].slice(Number(prefix.slice(-1)) - 1)
                        }
                      }
                    ]
                  },
                  {
                    [`${prefix}-a8908_ci`]: "yes"
                  }
                ]
              },
              {
                [`${prefix}-a8908_ci_amount`]: "over_25k"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_15_28` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_15_28_details`,
      type: "free_text_field",
      eim: hasEim(`${prefix}_a8908_15_28_details`, fragment_params),
      label: "If yes, provide details",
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
                        $and: [
                          {
                            [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
                          },
                          {
                            [`${draft ? "draft-" : ""}policy-children_count`]: {
                              $in: ["1", "2", "3", "4"].slice(Number(prefix.slice(-1)) - 1)
                            }
                          }
                        ]
                      },
                      {
                        [`${prefix}-a8908_ci`]: "yes"
                      }
                    ]
                  },
                  {
                    [`${prefix}-a8908_ci_amount`]: "over_25k"
                  }
                ]
              },
              {
                [`${prefix}-a8908_15_28`]: "yes"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 75,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_15_28_details` }] : undefined,
      editable: is_client ? true : undefined
    }
  ].filter(({ should_compile }) => should_compile || should_compile === undefined);

  removeShouldCompile(fields);
  return applyDisplayIf(fields, display_if);
};
