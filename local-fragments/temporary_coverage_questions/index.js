/**
 * Temporary and conditional coverage questions.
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
      id: `${draft ? "draft-" : ""}investor_1-temporary_heading`,
      type: "form_paragraph",
      value: "Temporary life insurance questions. To be eligible for temporary insurance, the people being insured must answer no to all the questions in this section and we must receive a payment with this application."
    },
    {
      id: `${draft ? "draft-" : ""}investor_1-temporary_questions`,
      type: "form_paragraph",
      value: "• Are you age 71 or older, or are any children to be insured under 15 days old? • Is the application on your life for more than $5 million? • Within the past 12 months, has an application for insurance on your life been declined or postponed? • Within the past 30 days, have you consulted or been treated by a healthcare provider (for anything other than an uncomplicated pregnancy or any minor condition for which no follow-up visit has been arranged or contemplated)? • Within the past 12 months, have you consulted or been treated by any healthcare provider for any known or suspected heart attack, stroke, cancer or the acquired immunodeficiency syndrome (AIDS) or ever tested positive for HIV, the virus that causes AIDS?"
    },
    {
      id: `${draft ? "draft-" : ""}investor_1-temporary_insurance_answer`,
      type: "radio_group",
      eim: hasEim("investor_1_temporary_insurance_answer", fragment_params),
      title: "First insured: if your answer to one or more of the questions above is yes, check yes. If your answer to all is no, check no.",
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-investor_1-temporary_insurance_answer` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}investor_2-temporary_insurance_answer`,
      type: "radio_group",
      eim: hasEim("investor_2_temporary_insurance_answer", fragment_params),
      title: "Joint insured: if your answer to one or more of the questions above is yes, check yes. If your answer to all is no, check no.",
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
        "context.second_insured": "yes"
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-investor_2-temporary_insurance_answer` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_1-temporary_insurance_answer`,
      type: "radio_group",
      eim: hasEim("child_1_temporary_insurance_answer", fragment_params),
      title: "Child 1: if the answer to one or more of the questions above is yes for this child, check yes. If the answer to all is no, check no.",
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_1-temporary_insurance_answer` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_2-temporary_insurance_answer`,
      type: "radio_group",
      eim: hasEim("child_2_temporary_insurance_answer", fragment_params),
      title: "Child 2: if the answer to one or more of the questions above is yes for this child, check yes. If the answer to all is no, check no.",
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_2-temporary_insurance_answer` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_3-temporary_insurance_answer`,
      type: "radio_group",
      eim: hasEim("child_3_temporary_insurance_answer", fragment_params),
      title: "Child 3: if the answer to one or more of the questions above is yes for this child, check yes. If the answer to all is no, check no.",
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_3-temporary_insurance_answer` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_4-temporary_insurance_answer`,
      type: "radio_group",
      eim: hasEim("child_4_temporary_insurance_answer", fragment_params),
      title: "Child 4: if the answer to one or more of the questions above is yes for this child, check yes. If the answer to all is no, check no.",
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_4-temporary_insurance_answer` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_di_conditional_heading`,
      type: "form_paragraph",
      value: "Conditions to qualify for conditional disability insurance",
      style: "background: #D5E8F9; padding: 8px; border-radius: 4px; border-left: 3px solid #2D8DE2; margin-bottom: 12px; display: inline-block; font-weight: bold; font-size: 14px;",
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
      id: `${draft ? "draft-" : ""}policy-a8908_13_1`,
      type: "radio_group",
      eim: hasEim("a8908_13_1", fragment_params),
      title: "Within the past 60 days, have you been admitted or been advised to be admitted to a hospital or other healthcare facility for any reason, other than pregnancy?",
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
            "context.coverage.disability": "disability"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-a8908_13_1` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_13_2_1`,
      type: "radio_group",
      eim: hasEim("a8908_13_2_1", fragment_params),
      title: "Been treated for or had any indication of heart disease, stroke or cancer?",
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
            "context.coverage.disability": "disability"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-a8908_13_2_1` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_13_2_2`,
      type: "radio_group",
      eim: hasEim("a8908_13_2_2", fragment_params),
      title: "Had any driver’s licence suspended?",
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
            "context.coverage.disability": "disability"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-a8908_13_2_2` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_13_2_3`,
      type: "radio_group",
      eim: hasEim("a8908_13_2_3", fragment_params),
      title: "Had any application for life, disability, critical illness or long-term care insurance declined or postponed?",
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
            "context.coverage.disability": "disability"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-a8908_13_2_3` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_13_2_4`,
      type: "radio_group",
      eim: hasEim("a8908_13_2_4", fragment_params),
      title: "Been absent from work for more than 15 consecutive days for health reasons or injury?",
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
            "context.coverage.disability": "disability"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-a8908_13_2_4` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_13_2_5`,
      type: "radio_group",
      eim: hasEim("a8908_13_2_5", fragment_params),
      title: "Been treated for or had any indication of any disease or disorder of the back or mental health?",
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
            "context.coverage.disability": "disability"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-a8908_13_2_5` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_12_1`,
      type: "radio_group",
      eim: hasEim("a8908_12_1", fragment_params),
      title: "Within the past 12 months, have you consulted or been treated by any healthcare provider for any known or suspected heart attack, stroke, cancer or the acquired immunodeficiency syndrome (AIDS) or ever tested positive for HIV, the virus that causes AIDS?",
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
                    [`${draft ? "draft-" : ""}child_1-a8908_term_rider`]: "yes"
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
                    [`${draft ? "draft-" : ""}child_2-a8908_term_rider`]: "yes"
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
                    [`${draft ? "draft-" : ""}child_3-a8908_term_rider`]: "yes"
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
                    [`${draft ? "draft-" : ""}child_4-a8908_term_rider`]: "yes"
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-a8908_12_1` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_12_2`,
      type: "radio_group",
      eim: hasEim("a8908_12_2", fragment_params),
      title: "Within the past 30 days, have you consulted or been treated by a healthcare provider (for anything other than an uncomplicated pregnancy or any minor condition for which no follow-up visit has been arranged or contemplated)?",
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
                    [`${draft ? "draft-" : ""}child_1-a8908_term_rider`]: "yes"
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
                    [`${draft ? "draft-" : ""}child_2-a8908_term_rider`]: "yes"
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
                    [`${draft ? "draft-" : ""}child_3-a8908_term_rider`]: "yes"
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
                    [`${draft ? "draft-" : ""}child_4-a8908_term_rider`]: "yes"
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-a8908_12_2` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_12_3`,
      type: "radio_group",
      eim: hasEim("a8908_12_3", fragment_params),
      title: "Within the past 12 months, have you been a proposed insured under any application for life insurance that was declined or postponed?",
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
                    [`${draft ? "draft-" : ""}child_1-a8908_term_rider`]: "yes"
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
                    [`${draft ? "draft-" : ""}child_2-a8908_term_rider`]: "yes"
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
                    [`${draft ? "draft-" : ""}child_3-a8908_term_rider`]: "yes"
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
                    [`${draft ? "draft-" : ""}child_4-a8908_term_rider`]: "yes"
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-a8908_12_3` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_12_3_details`,
      type: "free_text_field",
      eim: hasEim("a8908_12_3_details", fragment_params),
      label: "If yes to any question above, provide name(s) of proposed insured(s) concerned",
      required: required,
      display_if: {
        $and: [
          {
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
                        [`${draft ? "draft-" : ""}child_1-a8908_term_rider`]: "yes"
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
                        [`${draft ? "draft-" : ""}child_2-a8908_term_rider`]: "yes"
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
                        [`${draft ? "draft-" : ""}child_3-a8908_term_rider`]: "yes"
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
                        [`${draft ? "draft-" : ""}child_4-a8908_term_rider`]: "yes"
                      }
                    ]
                  }
                ]
              }
            ]
          },
          {
            [`${draft ? "draft-" : ""}policy-a8908_12_3`]: "yes"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 101,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-a8908_12_3_details` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_1-a8908_13_7`,
      type: "radio_group",
      eim: hasEim("child_1_a8908_13_7", fragment_params),
      title: "Within the past 60 days, has the child been admitted to a hospital or other healthcare facility?",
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_1-a8908_13_7` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_1-a8908_13_8`,
      type: "radio_group",
      eim: hasEim("child_1_a8908_13_8", fragment_params),
      title: "Has the child ever consulted a healthcare provider, received treatment or undergone tests for any of the following conditions: any indication of loss of speech or hearing, blindness, diabetes, heart disorder, cancer, the acquired immunodeficiency syndrome (AIDS) or tested positive for HIV, the virus that causes AIDS?",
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_1-a8908_13_8` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_1-a8908_13_9`,
      type: "radio_group",
      eim: hasEim("child_1_a8908_13_9", fragment_params),
      title: "Has the child ever had any congenital abnormalities, hereditary disorders, or have current medical problems requiring treatment or pending investigation?",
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_1-a8908_13_9` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_1-a8908_13_10`,
      type: "radio_group",
      eim: hasEim("child_1_a8908_13_10", fragment_params),
      title: "Has the child ever had any application for life or critical illness insurance that was declined, postponed or modified medically in any way, excluding any policy where all modifications have been removed?",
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_1-a8908_13_10` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_2-a8908_13_7`,
      type: "radio_group",
      eim: hasEim("child_2_a8908_13_7", fragment_params),
      title: "Within the past 60 days, has the child been admitted to a hospital or other healthcare facility?",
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_2-a8908_13_7` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_2-a8908_13_8`,
      type: "radio_group",
      eim: hasEim("child_2_a8908_13_8", fragment_params),
      title: "Has the child ever consulted a healthcare provider, received treatment or undergone tests for any of the following conditions: any indication of loss of speech or hearing, blindness, diabetes, heart disorder, cancer, the acquired immunodeficiency syndrome (AIDS) or tested positive for HIV, the virus that causes AIDS?",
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_2-a8908_13_8` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_2-a8908_13_9`,
      type: "radio_group",
      eim: hasEim("child_2_a8908_13_9", fragment_params),
      title: "Has the child ever had any congenital abnormalities, hereditary disorders, or have current medical problems requiring treatment or pending investigation?",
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_2-a8908_13_9` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_2-a8908_13_10`,
      type: "radio_group",
      eim: hasEim("child_2_a8908_13_10", fragment_params),
      title: "Has the child ever had any application for life or critical illness insurance that was declined, postponed or modified medically in any way, excluding any policy where all modifications have been removed?",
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_2-a8908_13_10` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_3-a8908_13_7`,
      type: "radio_group",
      eim: hasEim("child_3_a8908_13_7", fragment_params),
      title: "Within the past 60 days, has the child been admitted to a hospital or other healthcare facility?",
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_3-a8908_13_7` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_3-a8908_13_8`,
      type: "radio_group",
      eim: hasEim("child_3_a8908_13_8", fragment_params),
      title: "Has the child ever consulted a healthcare provider, received treatment or undergone tests for any of the following conditions: any indication of loss of speech or hearing, blindness, diabetes, heart disorder, cancer, the acquired immunodeficiency syndrome (AIDS) or tested positive for HIV, the virus that causes AIDS?",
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_3-a8908_13_8` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_3-a8908_13_9`,
      type: "radio_group",
      eim: hasEim("child_3_a8908_13_9", fragment_params),
      title: "Has the child ever had any congenital abnormalities, hereditary disorders, or have current medical problems requiring treatment or pending investigation?",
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_3-a8908_13_9` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_3-a8908_13_10`,
      type: "radio_group",
      eim: hasEim("child_3_a8908_13_10", fragment_params),
      title: "Has the child ever had any application for life or critical illness insurance that was declined, postponed or modified medically in any way, excluding any policy where all modifications have been removed?",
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_3-a8908_13_10` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_4-a8908_13_7`,
      type: "radio_group",
      eim: hasEim("child_4_a8908_13_7", fragment_params),
      title: "Within the past 60 days, has the child been admitted to a hospital or other healthcare facility?",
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_4-a8908_13_7` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_4-a8908_13_8`,
      type: "radio_group",
      eim: hasEim("child_4_a8908_13_8", fragment_params),
      title: "Has the child ever consulted a healthcare provider, received treatment or undergone tests for any of the following conditions: any indication of loss of speech or hearing, blindness, diabetes, heart disorder, cancer, the acquired immunodeficiency syndrome (AIDS) or tested positive for HIV, the virus that causes AIDS?",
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_4-a8908_13_8` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_4-a8908_13_9`,
      type: "radio_group",
      eim: hasEim("child_4_a8908_13_9", fragment_params),
      title: "Has the child ever had any congenital abnormalities, hereditary disorders, or have current medical problems requiring treatment or pending investigation?",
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_4-a8908_13_9` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}child_4-a8908_13_10`,
      type: "radio_group",
      eim: hasEim("child_4_a8908_13_10", fragment_params),
      title: "Has the child ever had any application for life or critical illness insurance that was declined, postponed or modified medically in any way, excluding any policy where all modifications have been removed?",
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-child_4-a8908_13_10` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_temp_heading`,
      type: "form_paragraph",
      value: "Conditions to qualify for temporary life insurance",
      style: "background: #D5E8F9; padding: 8px; border-radius: 4px; border-left: 3px solid #2D8DE2; margin-bottom: 12px; display: inline-block; font-weight: bold; font-size: 14px;",
      display_if: {
        "context.application_form": "17-8908"
      }
    },
    {
      id: `${draft ? "draft-" : ""}investor_1-a8908_12_1`,
      type: "radio_group",
      eim: hasEim("investor_1_a8908_12_1", fragment_params),
      title: "Within the past 12 months, have you consulted or been treated by any healthcare provider for any known or suspected heart attack, stroke, cancer or the acquired immunodeficiency syndrome (AIDS) or ever tested positive for HIV, the virus that causes AIDS?",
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-investor_1-a8908_12_1` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}investor_1-a8908_12_2`,
      type: "radio_group",
      eim: hasEim("investor_1_a8908_12_2", fragment_params),
      title: "Within the past 30 days, have you consulted or been treated by a healthcare provider (for anything other than an uncomplicated pregnancy or any minor condition for which no follow-up visit has been arranged or contemplated)?",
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-investor_1-a8908_12_2` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}investor_1-a8908_12_3`,
      type: "radio_group",
      eim: hasEim("investor_1_a8908_12_3", fragment_params),
      title: "Within the past 12 months, have you been a proposed insured under any application for life insurance that was declined or postponed?",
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-investor_1-a8908_12_3` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}investor_2-a8908_12_1`,
      type: "radio_group",
      eim: hasEim("investor_2_a8908_12_1", fragment_params),
      title: "Within the past 12 months, have you consulted or been treated by any healthcare provider for any known or suspected heart attack, stroke, cancer or the acquired immunodeficiency syndrome (AIDS) or ever tested positive for HIV, the virus that causes AIDS?",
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
            "context.second_insured": "yes"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-investor_2-a8908_12_1` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}investor_2-a8908_12_2`,
      type: "radio_group",
      eim: hasEim("investor_2_a8908_12_2", fragment_params),
      title: "Within the past 30 days, have you consulted or been treated by a healthcare provider (for anything other than an uncomplicated pregnancy or any minor condition for which no follow-up visit has been arranged or contemplated)?",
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
            "context.second_insured": "yes"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-investor_2-a8908_12_2` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}investor_2-a8908_12_3`,
      type: "radio_group",
      eim: hasEim("investor_2_a8908_12_3", fragment_params),
      title: "Within the past 12 months, have you been a proposed insured under any application for life insurance that was declined or postponed?",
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
            "context.second_insured": "yes"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-investor_2-a8908_12_3` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_temp_insureds_concerned`,
      type: "free_text_field",
      eim: hasEim("a8908_temp_insureds_concerned", fragment_params),
      label: "If yes to any question above: name(s) of the proposed insured(s) concerned",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $or: [
              {
                [`${draft ? "draft-" : ""}investor_1-a8908_12_1`]: "yes"
              },
              {
                [`${draft ? "draft-" : ""}investor_1-a8908_12_2`]: "yes"
              },
              {
                [`${draft ? "draft-" : ""}investor_1-a8908_12_3`]: "yes"
              },
              {
                [`${draft ? "draft-" : ""}investor_2-a8908_12_1`]: "yes"
              },
              {
                [`${draft ? "draft-" : ""}investor_2-a8908_12_2`]: "yes"
              },
              {
                [`${draft ? "draft-" : ""}investor_2-a8908_12_3`]: "yes"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 101,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-a8908_temp_insureds_concerned` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_conditional_heading`,
      type: "form_paragraph",
      value: "Conditions to qualify for conditional critical illness insurance (adult)",
      style: "background: #D5E8F9; padding: 8px; border-radius: 4px; border-left: 3px solid #2D8DE2; margin-bottom: 12px; display: inline-block; font-weight: bold; font-size: 14px;",
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            "context.coverage.critical_illness": "critical_illness"
          }
        ]
      }
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_13_3`,
      type: "radio_group",
      eim: hasEim("a8908_13_3", fragment_params),
      title: "Within the past 60 days, have you been admitted or been advised to be admitted to a hospital or other healthcare facility for any reason, other than pregnancy?",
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
            "context.coverage.critical_illness": "critical_illness"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-a8908_13_3` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_13_4`,
      type: "radio_group",
      eim: hasEim("a8908_13_4", fragment_params),
      title: "Have you ever been treated for or had any indication of angina, abnormal ECG, transient ischemic attack (TIA), multiple sclerosis, Parkinson’s disease, Alzheimer’s disease, amyotrophic lateral sclerosis (ALS or Lou Gehrig’s disease) or motor neuron disease?",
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
            "context.coverage.critical_illness": "critical_illness"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-a8908_13_4` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_13_5`,
      type: "radio_group",
      eim: hasEim("a8908_13_5", fragment_params),
      title: "Have you ever consulted a healthcare provider, received treatment or undergone tests for any of the following conditions: heart or circulatory disease, heart attack, chest pain, stroke, paralysis, blindness, diabetes, elevated blood pressure, chronic kidney disease, liver or lung disease, cancer, the acquired immunodeficiency syndrome (AIDS) or tested positive for HIV, the virus that causes AIDS?",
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
            "context.coverage.critical_illness": "critical_illness"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-a8908_13_5` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_13_6`,
      type: "radio_group",
      eim: hasEim("a8908_13_6", fragment_params),
      title: "Have you ever been a proposed insured under any application for life, disability, critical illness or long-term care insurance that was declined, postponed or modified medically in any way, excluding any policy where all modifications have been removed?",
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
            "context.coverage.critical_illness": "critical_illness"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-a8908_13_6` }] : undefined,
      editable: is_client ? true : undefined
    }
  ].filter(({ should_compile }) => should_compile || should_compile === undefined);

  removeShouldCompile(fields);
  return applyDisplayIf(fields, display_if);
};
