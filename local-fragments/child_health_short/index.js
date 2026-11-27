/**
 * Section 16 for one child (17-8908).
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
      id: `${prefix}-a8908_s16_heading`,
      type: "form_paragraph",
      value: `Health information for child ${prefix.slice(-1)}`,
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
                $or: [
                  {
                    $and: [
                      {
                        [`${prefix}-a8908_ci`]: "yes"
                      },
                      {
                        [`${prefix}-a8908_ci_amount`]: "25k_or_less"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        [`${prefix}-a8908_term_rider`]: "yes"
                      },
                      {
                        $or: [
                          {
                            [`${prefix}-a8908_ci`]: {
                              $ne: "yes"
                            }
                          },
                          {
                            [`${prefix}-a8908_ci_amount`]: {
                              $ne: "over_25k"
                            }
                          }
                        ]
                      }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      }
    },
    {
      id: `${prefix}-a8908_16_units`,
      type: "radio_group",
      eim: hasEim(`${prefix}_a8908_16_units`, fragment_params),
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
                $or: [
                  {
                    $and: [
                      {
                        [`${prefix}-a8908_ci`]: "yes"
                      },
                      {
                        [`${prefix}-a8908_ci_amount`]: "25k_or_less"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        [`${prefix}-a8908_term_rider`]: "yes"
                      },
                      {
                        $or: [
                          {
                            [`${prefix}-a8908_ci`]: {
                              $ne: "yes"
                            }
                          },
                          {
                            [`${prefix}-a8908_ci_amount`]: {
                              $ne: "over_25k"
                            }
                          }
                        ]
                      }
                    ]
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_16_units` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_16_height_feet`,
      type: "number_field",
      eim: hasEim(`${prefix}_a8908_16_height_feet`, fragment_params),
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
                    $or: [
                      {
                        $and: [
                          {
                            [`${prefix}-a8908_ci`]: "yes"
                          },
                          {
                            [`${prefix}-a8908_ci_amount`]: "25k_or_less"
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            [`${prefix}-a8908_term_rider`]: "yes"
                          },
                          {
                            $or: [
                              {
                                [`${prefix}-a8908_ci`]: {
                                  $ne: "yes"
                                }
                              },
                              {
                                [`${prefix}-a8908_ci_amount`]: {
                                  $ne: "over_25k"
                                }
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  }
                ]
              },
              {
                [`${prefix}-a8908_16_units`]: "imperial"
              }
            ]
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid number",
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_16_height_feet` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_16_height_inches`,
      type: "number_field",
      eim: hasEim(`${prefix}_a8908_16_height_inches`, fragment_params),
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
                    $or: [
                      {
                        $and: [
                          {
                            [`${prefix}-a8908_ci`]: "yes"
                          },
                          {
                            [`${prefix}-a8908_ci_amount`]: "25k_or_less"
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            [`${prefix}-a8908_term_rider`]: "yes"
                          },
                          {
                            $or: [
                              {
                                [`${prefix}-a8908_ci`]: {
                                  $ne: "yes"
                                }
                              },
                              {
                                [`${prefix}-a8908_ci_amount`]: {
                                  $ne: "over_25k"
                                }
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  }
                ]
              },
              {
                [`${prefix}-a8908_16_units`]: "imperial"
              }
            ]
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid number",
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_16_height_inches` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_16_height_cm`,
      type: "number_field",
      eim: hasEim(`${prefix}_a8908_16_height_cm`, fragment_params),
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
                    $or: [
                      {
                        $and: [
                          {
                            [`${prefix}-a8908_ci`]: "yes"
                          },
                          {
                            [`${prefix}-a8908_ci_amount`]: "25k_or_less"
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            [`${prefix}-a8908_term_rider`]: "yes"
                          },
                          {
                            $or: [
                              {
                                [`${prefix}-a8908_ci`]: {
                                  $ne: "yes"
                                }
                              },
                              {
                                [`${prefix}-a8908_ci_amount`]: {
                                  $ne: "over_25k"
                                }
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  }
                ]
              },
              {
                [`${prefix}-a8908_16_units`]: "metric"
              }
            ]
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid number",
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_16_height_cm` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_16_weight_lb`,
      type: "number_field",
      eim: hasEim(`${prefix}_a8908_16_weight_lb`, fragment_params),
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
                    $or: [
                      {
                        $and: [
                          {
                            [`${prefix}-a8908_ci`]: "yes"
                          },
                          {
                            [`${prefix}-a8908_ci_amount`]: "25k_or_less"
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            [`${prefix}-a8908_term_rider`]: "yes"
                          },
                          {
                            $or: [
                              {
                                [`${prefix}-a8908_ci`]: {
                                  $ne: "yes"
                                }
                              },
                              {
                                [`${prefix}-a8908_ci_amount`]: {
                                  $ne: "over_25k"
                                }
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  }
                ]
              },
              {
                [`${prefix}-a8908_16_units`]: "imperial"
              }
            ]
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid number",
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_16_weight_lb` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_16_weight_kg`,
      type: "number_field",
      eim: hasEim(`${prefix}_a8908_16_weight_kg`, fragment_params),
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
                    $or: [
                      {
                        $and: [
                          {
                            [`${prefix}-a8908_ci`]: "yes"
                          },
                          {
                            [`${prefix}-a8908_ci_amount`]: "25k_or_less"
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            [`${prefix}-a8908_term_rider`]: "yes"
                          },
                          {
                            $or: [
                              {
                                [`${prefix}-a8908_ci`]: {
                                  $ne: "yes"
                                }
                              },
                              {
                                [`${prefix}-a8908_ci_amount`]: {
                                  $ne: "over_25k"
                                }
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  }
                ]
              },
              {
                [`${prefix}-a8908_16_units`]: "metric"
              }
            ]
          }
        ]
      },
      errors: {
        invalid_value: "Enter a valid number",
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_16_weight_kg` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_16_weight_loss`,
      type: "radio_group",
      eim: hasEim(`${prefix}_a8908_16_weight_loss`, fragment_params),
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
                $or: [
                  {
                    $and: [
                      {
                        [`${prefix}-a8908_ci`]: "yes"
                      },
                      {
                        [`${prefix}-a8908_ci_amount`]: "25k_or_less"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        [`${prefix}-a8908_term_rider`]: "yes"
                      },
                      {
                        $or: [
                          {
                            [`${prefix}-a8908_ci`]: {
                              $ne: "yes"
                            }
                          },
                          {
                            [`${prefix}-a8908_ci_amount`]: {
                              $ne: "over_25k"
                            }
                          }
                        ]
                      }
                    ]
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_16_weight_loss` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_16_weight_loss_details`,
      type: "free_text_field",
      eim: hasEim(`${prefix}_a8908_16_weight_loss_details`, fragment_params),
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
                    $or: [
                      {
                        $and: [
                          {
                            [`${prefix}-a8908_ci`]: "yes"
                          },
                          {
                            [`${prefix}-a8908_ci_amount`]: "25k_or_less"
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            [`${prefix}-a8908_term_rider`]: "yes"
                          },
                          {
                            $or: [
                              {
                                [`${prefix}-a8908_ci`]: {
                                  $ne: "yes"
                                }
                              },
                              {
                                [`${prefix}-a8908_ci_amount`]: {
                                  $ne: "over_25k"
                                }
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  }
                ]
              },
              {
                [`${prefix}-a8908_16_weight_loss`]: "yes"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 75,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_16_weight_loss_details` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_16_2_${prefix.replace("draft-", "")}_date_day`,
      type: "date_field",
      eim: hasEim(`${prefix}_a8908_16_2_${prefix.replace("draft-", "")}_date_day`, fragment_params),
      label: `Child ${prefix.slice(-1)}: Date`,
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
                      $in: ["1", "2", "3", "4"].slice(Number(prefix.slice(-1)) - 1)
                    }
                  }
                ]
              },
              {
                $or: [
                  {
                    $and: [
                      {
                        [`${prefix}-a8908_ci`]: "yes"
                      },
                      {
                        [`${prefix}-a8908_ci_amount`]: "25k_or_less"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        [`${prefix}-a8908_term_rider`]: "yes"
                      },
                      {
                        $or: [
                          {
                            [`${prefix}-a8908_ci`]: {
                              $ne: "yes"
                            }
                          },
                          {
                            [`${prefix}-a8908_ci_amount`]: {
                              $ne: "over_25k"
                            }
                          }
                        ]
                      }
                    ]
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_16_2_${prefix.replace("draft-", "")}_date_day` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_16_2_reason_for_visit_details`,
      type: "free_text_field",
      eim: hasEim(`${prefix}_a8908_16_2_reason_for_visit_details`, fragment_params),
      label: "Reason for visit, details of tests, results and any treatment prescribed",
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
                      $in: ["1", "2", "3", "4"].slice(Number(prefix.slice(-1)) - 1)
                    }
                  }
                ]
              },
              {
                $or: [
                  {
                    $and: [
                      {
                        [`${prefix}-a8908_ci`]: "yes"
                      },
                      {
                        [`${prefix}-a8908_ci_amount`]: "25k_or_less"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        [`${prefix}-a8908_term_rider`]: "yes"
                      },
                      {
                        $or: [
                          {
                            [`${prefix}-a8908_ci`]: {
                              $ne: "yes"
                            }
                          },
                          {
                            [`${prefix}-a8908_ci_amount`]: {
                              $ne: "over_25k"
                            }
                          }
                        ]
                      }
                    ]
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_16_2_reason_for_visit_details` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_16_3`,
      type: "radio_group",
      eim: hasEim(`${prefix}_a8908_16_3`, fragment_params),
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
                $or: [
                  {
                    $and: [
                      {
                        [`${prefix}-a8908_ci`]: "yes"
                      },
                      {
                        [`${prefix}-a8908_ci_amount`]: "25k_or_less"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        [`${prefix}-a8908_term_rider`]: "yes"
                      },
                      {
                        $or: [
                          {
                            [`${prefix}-a8908_ci`]: {
                              $ne: "yes"
                            }
                          },
                          {
                            [`${prefix}-a8908_ci_amount`]: {
                              $ne: "over_25k"
                            }
                          }
                        ]
                      }
                    ]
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_16_3` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_16_3_details`,
      type: "free_text_field",
      eim: hasEim(`${prefix}_a8908_16_3_details`, fragment_params),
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
                    $or: [
                      {
                        $and: [
                          {
                            [`${prefix}-a8908_ci`]: "yes"
                          },
                          {
                            [`${prefix}-a8908_ci_amount`]: "25k_or_less"
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            [`${prefix}-a8908_term_rider`]: "yes"
                          },
                          {
                            $or: [
                              {
                                [`${prefix}-a8908_ci`]: {
                                  $ne: "yes"
                                }
                              },
                              {
                                [`${prefix}-a8908_ci_amount`]: {
                                  $ne: "over_25k"
                                }
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  }
                ]
              },
              {
                [`${prefix}-a8908_16_3`]: "yes"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 75,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_16_3_details` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_16_4`,
      type: "radio_group",
      eim: hasEim(`${prefix}_a8908_16_4`, fragment_params),
      title: "Has the child been diagnosed or treated for, or had any known indication of, or undergone investigation for: asthma, the acquired immunodeficiency syndrome (AIDS) or a positive test for HIV (the virus that causes AIDS), aortic surgery, aplastic anemia, autism, bacterial meningitis, benign brain tumour, cancer, cerebral palsy, congenital heart disease, cystic fibrosis, diabetes, disorder of the arteries, epilepsy, hemophilia, heart attack,",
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
                      $in: ["1", "2", "3", "4"].slice(Number(prefix.slice(-1)) - 1)
                    }
                  }
                ]
              },
              {
                $or: [
                  {
                    $and: [
                      {
                        [`${prefix}-a8908_ci`]: "yes"
                      },
                      {
                        [`${prefix}-a8908_ci_amount`]: "25k_or_less"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        [`${prefix}-a8908_term_rider`]: "yes"
                      },
                      {
                        $or: [
                          {
                            [`${prefix}-a8908_ci`]: {
                              $ne: "yes"
                            }
                          },
                          {
                            [`${prefix}-a8908_ci_amount`]: {
                              $ne: "over_25k"
                            }
                          }
                        ]
                      }
                    ]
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_16_4` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_16_4_details`,
      type: "free_text_field",
      eim: hasEim(`${prefix}_a8908_16_4_details`, fragment_params),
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
                    $or: [
                      {
                        $and: [
                          {
                            [`${prefix}-a8908_ci`]: "yes"
                          },
                          {
                            [`${prefix}-a8908_ci_amount`]: "25k_or_less"
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            [`${prefix}-a8908_term_rider`]: "yes"
                          },
                          {
                            $or: [
                              {
                                [`${prefix}-a8908_ci`]: {
                                  $ne: "yes"
                                }
                              },
                              {
                                [`${prefix}-a8908_ci_amount`]: {
                                  $ne: "over_25k"
                                }
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  }
                ]
              },
              {
                [`${prefix}-a8908_16_4`]: "yes"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 75,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_16_4_details` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_16_5`,
      type: "radio_group",
      eim: hasEim(`${prefix}_a8908_16_5`, fragment_params),
      title: "Other than previously disclosed, does the child now have any disability, disease or health problem or is the child under treatment by diet, medicine or other means or is there any reason to believe the child may not be in good health and not free from symptoms, disease or disorder?",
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
                      $in: ["1", "2", "3", "4"].slice(Number(prefix.slice(-1)) - 1)
                    }
                  }
                ]
              },
              {
                $or: [
                  {
                    $and: [
                      {
                        [`${prefix}-a8908_ci`]: "yes"
                      },
                      {
                        [`${prefix}-a8908_ci_amount`]: "25k_or_less"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        [`${prefix}-a8908_term_rider`]: "yes"
                      },
                      {
                        $or: [
                          {
                            [`${prefix}-a8908_ci`]: {
                              $ne: "yes"
                            }
                          },
                          {
                            [`${prefix}-a8908_ci_amount`]: {
                              $ne: "over_25k"
                            }
                          }
                        ]
                      }
                    ]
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_16_5` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_16_5_details`,
      type: "free_text_field",
      eim: hasEim(`${prefix}_a8908_16_5_details`, fragment_params),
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
                    $or: [
                      {
                        $and: [
                          {
                            [`${prefix}-a8908_ci`]: "yes"
                          },
                          {
                            [`${prefix}-a8908_ci_amount`]: "25k_or_less"
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            [`${prefix}-a8908_term_rider`]: "yes"
                          },
                          {
                            $or: [
                              {
                                [`${prefix}-a8908_ci`]: {
                                  $ne: "yes"
                                }
                              },
                              {
                                [`${prefix}-a8908_ci_amount`]: {
                                  $ne: "over_25k"
                                }
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  }
                ]
              },
              {
                [`${prefix}-a8908_16_5`]: "yes"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 75,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_16_5_details` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_16_7`,
      type: "radio_group",
      eim: hasEim(`${prefix}_a8908_16_7`, fragment_params),
      title: "Is there any intention for the child to live or travel outside of Canada and the United States within the next 12 months?",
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
                      $in: ["1", "2", "3", "4"].slice(Number(prefix.slice(-1)) - 1)
                    }
                  }
                ]
              },
              {
                $or: [
                  {
                    $and: [
                      {
                        [`${prefix}-a8908_ci`]: "yes"
                      },
                      {
                        [`${prefix}-a8908_ci_amount`]: "25k_or_less"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        [`${prefix}-a8908_term_rider`]: "yes"
                      },
                      {
                        $or: [
                          {
                            [`${prefix}-a8908_ci`]: {
                              $ne: "yes"
                            }
                          },
                          {
                            [`${prefix}-a8908_ci_amount`]: {
                              $ne: "over_25k"
                            }
                          }
                        ]
                      }
                    ]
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_16_7` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_16_7_details`,
      type: "free_text_field",
      eim: hasEim(`${prefix}_a8908_16_7_details`, fragment_params),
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
                    $or: [
                      {
                        $and: [
                          {
                            [`${prefix}-a8908_ci`]: "yes"
                          },
                          {
                            [`${prefix}-a8908_ci_amount`]: "25k_or_less"
                          }
                        ]
                      },
                      {
                        $and: [
                          {
                            [`${prefix}-a8908_term_rider`]: "yes"
                          },
                          {
                            $or: [
                              {
                                [`${prefix}-a8908_ci`]: {
                                  $ne: "yes"
                                }
                              },
                              {
                                [`${prefix}-a8908_ci_amount`]: {
                                  $ne: "over_25k"
                                }
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  }
                ]
              },
              {
                [`${prefix}-a8908_16_7`]: "yes"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_16_7_details` }] : undefined,
      editable: is_client ? true : undefined
    }
  ].filter(({ should_compile }) => should_compile || should_compile === undefined);

  removeShouldCompile(fields);
  return applyDisplayIf(fields, display_if);
};
