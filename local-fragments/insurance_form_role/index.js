/**
 * The data entry roles' pages (and the Advisor role's), built from schema fragments.
 *
 * fragment_params:
 *
 * @param {String} role_key - data_entry, investor_1, investor_2 or advisor
 */
import { removeShouldCompile } from "fragment-utils/removeShouldCompile/index.js";

export default ({ fragment_params }) => {
  const { role_key } = fragment_params;
  const is_client = role_key === "investor_1" || role_key === "investor_2";

  let pages = [
    {
      id: "advisor_questions_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Application for life insurance (17-8921)",
      sidebar_section: "Advisor’s Report",
      sidebar_title: "Questions for advisors",
      fields: [
        {
          id: "advisor-advisor_details_questions_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/advisor_details",
          fragment_params: {
            prefix: "advisor",
            pipeline: "Advisor",
            eim_prefix: "advisor",
            has_eim: true,
            required: true,
            key: "questions"
          }
        }
      ],
      next: "advisor_report_page",
      should_compile: role_key === "advisor"
    },
    {
      id: "advisor_report_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Application for life insurance (17-8921)",
      sidebar_section: "Advisor’s Report",
      sidebar_title: "Needs assessment",
      fields: [
        {
          id: "advisor-advisor_report_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/advisor_report",
          fragment_params: {
            prefix: "advisor",
            pipeline: "Advisor",
            eim_prefix: "advisor",
            has_eim: true,
            required: true
          }
        }
      ],
      next: "advisor_information_page",
      should_compile: role_key === "advisor"
    },
    {
      id: "advisor_information_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Application for life insurance (17-8921)",
      sidebar_section: "Advisor’s Report",
      sidebar_title: "Advisor information",
      fields: [
        {
          id: "advisor-advisor_details_information_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/advisor_details",
          fragment_params: {
            prefix: "advisor",
            pipeline: "Advisor",
            eim_prefix: "advisor",
            has_eim: true,
            required: true,
            key: "information"
          }
        }
      ],
      next: "advisor_exams_page",
      should_compile: role_key === "advisor"
    },
    {
      id: "advisor_exams_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Application for life insurance (17-8921)",
      sidebar_section: "Advisor’s Report",
      sidebar_title: "Medical evidence and instructions",
      fields: [
        {
          id: "advisor-advisor_details_exams_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/advisor_details",
          fragment_params: {
            prefix: "advisor",
            pipeline: "Advisor",
            eim_prefix: "advisor",
            has_eim: true,
            required: true,
            key: "exams"
          }
        }
      ],
      next: "advisor_signing_location_page",
      should_compile: role_key === "advisor"
    },
    {
      id: "advisor-review_and_sign_fragment",
      type: "fragment_inclusion",
      fragment_name: "local-fragments/review_and_sign",
      fragment_params: {
        role_key: "advisor"
      },
      should_compile: role_key === "advisor"
    },
    {
      id: "investor_2_entry_jump",
      type: "jump",
      branches: [
        {
          condition: {
            $or: [
              {
                $and: [
                  {
                    "context.advisor_or_client_driven": {
                      $in: [
                        "client_led",
                        "advisor_first"
                      ]
                    }
                  },
                  {
                    "context.application_form": "17-8908"
                  }
                ]
              },
              {
                "context.advisor_or_client_driven": {
                  $in: [
                    "client_led",
                    "advisor_first"
                  ]
                }
              }
            ]
          },
          next: "investor_2_identity_page"
        },
        {
          next: "investor_2_signing_location_page"
        }
      ],
      should_compile: role_key === "investor_2"
    },
    {
      id: "investor_1_entry_jump",
      type: "jump",
      branches: [
        {
          condition: {
            "context.advisor_or_client_driven": {
              $in: [
                "client_led",
                "advisor_first"
              ]
            }
          },
          next: "general_information_page"
        },
        {
          next: "investor_1_signing_location_page"
        }
      ],
      should_compile: role_key === "investor_1"
    },
    {
      id: "advisor_entry_jump",
      type: "jump",
      branches: [
        {
          condition: {
            "context.advisor_or_client_driven": "advisor_first"
          },
          next: "draft_general_information_page"
        },
        {
          next: "general_information_page"
        }
      ],
      should_compile: role_key === "data_entry"
    },
    {
      id: "general_information_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Application for life insurance (17-8921)",
      sidebar_section: "General Information",
      fields: [
        {
          id: "policy-general_information_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/general_information",
          fragment_params: {
            prefix: "policy",
            pipeline: "Policy",
            eim_prefix: "policy",
            has_eim: true,
            required: true,
            draft: false,
            is_client: is_client
          }
        }
      ],
      next: "investor_1_identity_page",
      should_compile: ["data_entry", "investor_1"].includes(role_key)
    },
    {
      id: "investor_1_identity_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Application for life insurance (17-8921)",
      sidebar_section: "Investor 1 Personal Information",
      sidebar_title: "Identity and contact",
      fields: [
        {
          id: "investor_1-person_identity_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/person_identity",
          fragment_params: {
            prefix: "investor_1",
            pipeline: "Investor 1",
            eim_prefix: "investor",
            has_eim: true,
            required: true,
            draft: false,
            is_client: is_client,
            is_joint_insured: false
          }
        },
        {
          id: "investor_1-contact_information_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/contact_information",
          fragment_params: {
            prefix: "investor_1",
            pipeline: "Investor 1",
            eim_prefix: "investor",
            has_eim: true,
            required: true,
            draft: false,
            is_client: is_client,
            is_joint_insured: false
          }
        }
      ],
      next: "investor_1_background_page",
      should_compile: ["data_entry", "investor_1"].includes(role_key)
    },
    {
      id: "investor_1_background_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Application for life insurance (17-8921)",
      sidebar_section: "Investor 1 Personal Information",
      sidebar_title: "Language, birthplace and residency",
      fields: [
        {
          id: "investor_1-language_and_presence_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/language_and_presence",
          fragment_params: {
            prefix: "investor_1",
            pipeline: "Investor 1",
            eim_prefix: "investor",
            has_eim: true,
            required: true,
            draft: false,
            is_client: is_client,
            is_joint_insured: false
          }
        },
        {
          id: "investor_1-residency_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/residency",
          fragment_params: {
            prefix: "investor_1",
            pipeline: "Investor 1",
            eim_prefix: "investor",
            has_eim: true,
            required: true,
            draft: false,
            is_client: is_client,
            is_joint_insured: false
          }
        }
      ],
      next: "investor_1_employment_page",
      should_compile: ["data_entry", "investor_1"].includes(role_key)
    },
    {
      id: "investor_1_employment_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Application for life insurance (17-8921)",
      sidebar_section: "Investor 1 Financial Information",
      sidebar_title: "Employment and finances",
      fields: [
        {
          id: "investor_1-employment_and_income_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/employment_and_income",
          fragment_params: {
            prefix: "investor_1",
            pipeline: "Investor 1",
            eim_prefix: "investor",
            has_eim: true,
            required: true,
            draft: false,
            is_client: is_client,
            is_joint_insured: false
          }
        },
        {
          id: "investor_1-financial_profile_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/financial_profile",
          fragment_params: {
            prefix: "investor_1",
            pipeline: "Investor 1",
            eim_prefix: "investor",
            has_eim: true,
            required: true,
            draft: false,
            is_client: is_client,
            is_joint_insured: false
          }
        }
      ],
      next: "investor_1_insurance_history_page",
      should_compile: ["data_entry", "investor_1"].includes(role_key)
    },
    {
      id: "investor_1_insurance_history_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Application for life insurance (17-8921)",
      sidebar_section: "Investor 1 Financial Information",
      sidebar_title: "Insurance history",
      fields: [
        {
          id: "investor_1-insurance_history_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/insurance_history",
          fragment_params: {
            prefix: "investor_1",
            pipeline: "Investor 1",
            eim_prefix: "investor",
            has_eim: true,
            required: true,
            draft: false,
            is_client: is_client,
            is_joint_insured: false
          }
        }
      ],
      next: "investor_1_disability_jump",
      should_compile: ["data_entry", "investor_1"].includes(role_key)
    },
    {
      id: "investor_1_disability_jump",
      type: "jump",
      branches: [
        {
          condition: {
            $and: [
              {
                "context.application_form": "17-8908"
              },
              {
                "context.coverage.disability": "disability"
              }
            ]
          },
          next: "investor_1_disability_page"
        },
        {
          next: "investor_1_lifestyle_page"
        }
      ],
      should_compile: ["data_entry", "investor_1"].includes(role_key)
    },
    {
      id: "investor_1_disability_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Application for life, critical illness and disability insurance (17-8908)",
      sidebar_section: "Investor 1 Disability Insurance",
      sidebar_title: "Occupation and duties",
      fields: [
        {
          id: "investor_1-disability_profile_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/disability_profile",
          fragment_params: {
            prefix: "investor_1",
            pipeline: "Investor 1",
            eim_prefix: "investor",
            has_eim: true,
            required: true,
            draft: false,
            is_client: is_client,
            is_joint_insured: false
          }
        }
      ],
      next: "investor_1_lifestyle_page",
      should_compile: ["data_entry", "investor_1"].includes(role_key)
    },
    {
      id: "investor_1_lifestyle_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Application for life insurance (17-8921)",
      sidebar_section: "Investor 1 Lifestyle",
      sidebar_title: "Tobacco, alcohol and drugs",
      fields: [
        {
          id: "investor_1-lifestyle_questions_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/lifestyle_questions",
          fragment_params: {
            prefix: "investor_1",
            pipeline: "Investor 1",
            eim_prefix: "investor",
            has_eim: true,
            required: true,
            draft: false,
            is_client: is_client,
            is_joint_insured: false
          }
        }
      ],
      next: "investor_1_measures_page",
      should_compile: ["data_entry", "investor_1"].includes(role_key)
    },
    {
      id: "investor_1_measures_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Application for life insurance (17-8921)",
      sidebar_section: "Investor 1 Medical History",
      sidebar_title: "Healthcare provider",
      fields: [
        {
          id: "investor_1-provider_and_measures_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/provider_and_measures",
          fragment_params: {
            prefix: "investor_1",
            pipeline: "Investor 1",
            eim_prefix: "investor",
            has_eim: true,
            required: true,
            draft: false,
            is_client: is_client,
            is_joint_insured: false
          }
        }
      ],
      next: "investor_1_medical_jump",
      should_compile: ["data_entry", "investor_1"].includes(role_key)
    },
    {
      id: "investor_1_medical_jump",
      type: "jump",
      branches: [
        {
          condition: {
            $or: [
              {
                $and: [
                  {
                    "context.application_form": "17-8921"
                  },
                  {
                    $not: {
                      "investor_1-full_medical_exam": "yes"
                    }
                  }
                ]
              },
              {
                $and: [
                  {
                    "context.application_form": "17-8921"
                  },
                  {
                    $and: [
                      {
                        $not: {
                          "investor_1-full_medical_exam": "yes"
                        }
                      },
                      {
                        $or: [
                          {
                            "investor_1-health_8_7_a": "yes"
                          },
                          {
                            "investor_1-health_8_7_b": "yes"
                          },
                          {
                            "investor_1-health_8_7_c": "yes"
                          },
                          {
                            "investor_1-health_8_7_d": "yes"
                          },
                          {
                            "investor_1-health_8_7_e": "yes"
                          },
                          {
                            "investor_1-health_8_7_f": "yes"
                          },
                          {
                            "investor_1-health_8_7_g": "yes"
                          },
                          {
                            "investor_1-health_8_7_h": "yes"
                          },
                          {
                            "investor_1-health_8_7_i": "yes"
                          },
                          {
                            "investor_1-health_8_7_j": "yes"
                          },
                          {
                            "investor_1-health_8_7_k": "yes"
                          },
                          {
                            "investor_1-health_8_7_l": "yes"
                          },
                          {
                            "investor_1-health_8_7_m": "yes"
                          },
                          {
                            "investor_1-health_8_7_n": "yes"
                          },
                          {
                            "investor_1-health_8_8_a": "yes"
                          },
                          {
                            "investor_1-health_8_8_b": "yes"
                          },
                          {
                            "investor_1-health_8_8_c": "yes"
                          },
                          {
                            "investor_1-health_8_8_d": "yes"
                          },
                          {
                            "investor_1-health_8_9_a": "yes"
                          },
                          {
                            "investor_1-health_8_9_b": "yes"
                          },
                          {
                            "investor_1-health_8_9_c": "yes"
                          },
                          {
                            "investor_1-health_8_9_d": "yes"
                          },
                          {
                            "investor_1-health_8_9_e": "yes"
                          },
                          {
                            "investor_1-health_8_10_a": "yes"
                          },
                          {
                            "investor_1-health_8_10_b": "yes"
                          },
                          {
                            "investor_1-health_8_10_c": "yes"
                          },
                          {
                            "investor_1-health_8_10_d": "yes"
                          },
                          {
                            "investor_1-health_8_10_e": "yes"
                          }
                        ]
                      }
                    ]
                  }
                ]
              },
              {
                $and: [
                  {
                    "context.application_form": "17-8908"
                  },
                  {
                    $not: {
                      "investor_1-a8908_14_55": "yes"
                    }
                  }
                ]
              },
              {
                $and: [
                  {
                    "context.application_form": "17-8908"
                  },
                  {
                    $not: {
                      "investor_1-a8908_14_55": "yes"
                    }
                  }
                ]
              },
              {
                $and: [
                  {
                    "context.application_form": "17-8908"
                  },
                  {
                    $and: [
                      {
                        $not: {
                          "investor_1-a8908_14_55": "yes"
                        }
                      },
                      {
                        $or: [
                          {
                            "investor_1-a8908_14_57_m": "yes"
                          },
                          {
                            "investor_1-a8908_14_57_n": "yes"
                          }
                        ]
                      }
                    ]
                  }
                ]
              },
              {
                $and: [
                  {
                    "context.application_form": "17-8908"
                  },
                  {
                    "investor_1-age_ifl": {
                      $gte: 70
                    }
                  }
                ]
              }
            ]
          },
          next: "investor_1_medical_page"
        },
        {
          next: "investor_1_family_jump"
        }
      ],
      should_compile: ["data_entry", "investor_1"].includes(role_key)
    },
    {
      id: "investor_1_medical_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Application for life insurance (17-8921)",
      sidebar_section: "Investor 1 Medical History",
      sidebar_title: "Health questions",
      fields: [
        {
          id: "investor_1-medical_questions_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/medical_questions",
          fragment_params: {
            prefix: "investor_1",
            pipeline: "Investor 1",
            eim_prefix: "investor",
            has_eim: true,
            required: true,
            draft: false,
            is_client: is_client,
            is_joint_insured: false
          }
        }
      ],
      next: "investor_1_family_jump",
      should_compile: ["data_entry", "investor_1"].includes(role_key)
    },
    {
      id: "investor_1_family_jump",
      type: "jump",
      branches: [
        {
          condition: {
            $or: [
              {
                $and: [
                  {
                    "context.application_form": "17-8921"
                  },
                  {
                    $not: {
                      "investor_1-full_medical_exam": "yes"
                    }
                  }
                ]
              },
              {
                $and: [
                  {
                    "context.application_form": "17-8908"
                  },
                  {
                    $not: {
                      "investor_1-a8908_14_55": "yes"
                    }
                  }
                ]
              }
            ]
          },
          next: "investor_1_family_page"
        },
        {
          next: "children_jump"
        }
      ],
      should_compile: role_key === "investor_1"
    },
    {
      id: "investor_1_family_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Application for life insurance (17-8921)",
      sidebar_section: "Investor 1 Medical History",
      sidebar_title: "Build and family history",
      fields: [
        {
          id: "investor_1-family_history_list_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/family_history_list",
          fragment_params: {
            prefix: "investor_1",
            pipeline: "Investor 1",
            eim_prefix: "investor",
            has_eim: true,
            required: true,
            draft: false,
            is_client: is_client,
            is_joint_insured: false
          }
        }
      ],
      next: "children_jump",
      should_compile: role_key === "investor_1"
    },
    {
      id: "investor_1_family_jump",
      type: "jump",
      branches: [
        {
          condition: {
            $or: [
              {
                $and: [
                  {
                    "context.application_form": "17-8921"
                  },
                  {
                    $not: {
                      "investor_1-full_medical_exam": "yes"
                    }
                  }
                ]
              },
              {
                $and: [
                  {
                    "context.application_form": "17-8908"
                  },
                  {
                    $not: {
                      "investor_1-a8908_14_55": "yes"
                    }
                  }
                ]
              }
            ]
          },
          next: "investor_1_family_page"
        },
        {
          next: "investor_2_jump"
        }
      ],
      should_compile: role_key === "data_entry"
    },
    {
      id: "investor_1_family_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Application for life insurance (17-8921)",
      sidebar_section: "Investor 1 Medical History",
      sidebar_title: "Build and family history",
      fields: [
        {
          id: "investor_1-family_history_list_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/family_history_list",
          fragment_params: {
            prefix: "investor_1",
            pipeline: "Investor 1",
            eim_prefix: "investor",
            has_eim: true,
            required: true,
            draft: false,
            is_client: is_client,
            is_joint_insured: false
          }
        }
      ],
      next: "investor_2_jump",
      should_compile: role_key === "data_entry"
    },
    {
      id: "investor_2_jump",
      type: "jump",
      branches: [
        {
          condition: {
            "context.second_insured": "yes"
          },
          next: "investor_2_identity_page"
        },
        {
          next: "children_jump"
        }
      ],
      should_compile: role_key === "data_entry"
    },
    {
      id: "investor_2_identity_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Application for life insurance (17-8921)",
      sidebar_section: "Investor 2 Personal Information",
      sidebar_title: "Identity and contact",
      fields: [
        {
          id: "investor_2-person_identity_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/person_identity",
          fragment_params: {
            prefix: "investor_2",
            pipeline: "Investor 2",
            eim_prefix: "investor",
            has_eim: true,
            required: true,
            draft: false,
            is_client: is_client,
            is_joint_insured: true
          }
        },
        {
          id: "investor_2-contact_information_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/contact_information",
          fragment_params: {
            prefix: "investor_2",
            pipeline: "Investor 2",
            eim_prefix: "investor",
            has_eim: true,
            required: true,
            draft: false,
            is_client: is_client,
            is_joint_insured: true
          }
        }
      ],
      next: "investor_2_background_page",
      should_compile: ["data_entry", "investor_2"].includes(role_key)
    },
    {
      id: "investor_2_background_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Application for life insurance (17-8921)",
      sidebar_section: "Investor 2 Personal Information",
      sidebar_title: "Language, birthplace and residency",
      fields: [
        {
          id: "investor_2-language_and_presence_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/language_and_presence",
          fragment_params: {
            prefix: "investor_2",
            pipeline: "Investor 2",
            eim_prefix: "investor",
            has_eim: true,
            required: true,
            draft: false,
            is_client: is_client,
            is_joint_insured: true
          }
        },
        {
          id: "investor_2-residency_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/residency",
          fragment_params: {
            prefix: "investor_2",
            pipeline: "Investor 2",
            eim_prefix: "investor",
            has_eim: true,
            required: true,
            draft: false,
            is_client: is_client,
            is_joint_insured: true
          }
        }
      ],
      next: "investor_2_employment_page",
      should_compile: ["data_entry", "investor_2"].includes(role_key)
    },
    {
      id: "investor_2_employment_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Application for life insurance (17-8921)",
      sidebar_section: "Investor 2 Financial Information",
      sidebar_title: "Employment and finances",
      fields: [
        {
          id: "investor_2-employment_and_income_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/employment_and_income",
          fragment_params: {
            prefix: "investor_2",
            pipeline: "Investor 2",
            eim_prefix: "investor",
            has_eim: true,
            required: true,
            draft: false,
            is_client: is_client,
            is_joint_insured: true
          }
        },
        {
          id: "investor_2-financial_profile_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/financial_profile",
          fragment_params: {
            prefix: "investor_2",
            pipeline: "Investor 2",
            eim_prefix: "investor",
            has_eim: true,
            required: true,
            draft: false,
            is_client: is_client,
            is_joint_insured: true
          }
        }
      ],
      next: "investor_2_insurance_history_page",
      should_compile: ["data_entry", "investor_2"].includes(role_key)
    },
    {
      id: "investor_2_insurance_history_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Application for life insurance (17-8921)",
      sidebar_section: "Investor 2 Financial Information",
      sidebar_title: "Insurance history",
      fields: [
        {
          id: "investor_2-insurance_history_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/insurance_history",
          fragment_params: {
            prefix: "investor_2",
            pipeline: "Investor 2",
            eim_prefix: "investor",
            has_eim: true,
            required: true,
            draft: false,
            is_client: is_client,
            is_joint_insured: true
          }
        }
      ],
      next: "investor_2_lifestyle_page",
      should_compile: ["data_entry", "investor_2"].includes(role_key)
    },
    {
      id: "investor_2_lifestyle_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Application for life insurance (17-8921)",
      sidebar_section: "Investor 2 Lifestyle",
      sidebar_title: "Tobacco, alcohol and drugs",
      fields: [
        {
          id: "investor_2-lifestyle_questions_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/lifestyle_questions",
          fragment_params: {
            prefix: "investor_2",
            pipeline: "Investor 2",
            eim_prefix: "investor",
            has_eim: true,
            required: true,
            draft: false,
            is_client: is_client,
            is_joint_insured: true
          }
        }
      ],
      next: "investor_2_measures_page",
      should_compile: ["data_entry", "investor_2"].includes(role_key)
    },
    {
      id: "investor_2_measures_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Application for life insurance (17-8921)",
      sidebar_section: "Investor 2 Medical History",
      sidebar_title: "Healthcare provider",
      fields: [
        {
          id: "investor_2-provider_and_measures_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/provider_and_measures",
          fragment_params: {
            prefix: "investor_2",
            pipeline: "Investor 2",
            eim_prefix: "investor",
            has_eim: true,
            required: true,
            draft: false,
            is_client: is_client,
            is_joint_insured: true
          }
        }
      ],
      next: "investor_2_medical_jump",
      should_compile: ["data_entry", "investor_2"].includes(role_key)
    },
    {
      id: "investor_2_medical_jump",
      type: "jump",
      branches: [
        {
          condition: {
            $or: [
              {
                $and: [
                  {
                    "context.application_form": "17-8921"
                  },
                  {
                    $not: {
                      "investor_2-full_medical_exam": "yes"
                    }
                  }
                ]
              },
              {
                $and: [
                  {
                    "context.application_form": "17-8921"
                  },
                  {
                    $and: [
                      {
                        $not: {
                          "investor_2-full_medical_exam": "yes"
                        }
                      },
                      {
                        $or: [
                          {
                            "investor_2-health_8_7_a": "yes"
                          },
                          {
                            "investor_2-health_8_7_b": "yes"
                          },
                          {
                            "investor_2-health_8_7_c": "yes"
                          },
                          {
                            "investor_2-health_8_7_d": "yes"
                          },
                          {
                            "investor_2-health_8_7_e": "yes"
                          },
                          {
                            "investor_2-health_8_7_f": "yes"
                          },
                          {
                            "investor_2-health_8_7_g": "yes"
                          },
                          {
                            "investor_2-health_8_7_h": "yes"
                          },
                          {
                            "investor_2-health_8_7_i": "yes"
                          },
                          {
                            "investor_2-health_8_7_j": "yes"
                          },
                          {
                            "investor_2-health_8_7_k": "yes"
                          },
                          {
                            "investor_2-health_8_7_l": "yes"
                          },
                          {
                            "investor_2-health_8_7_m": "yes"
                          },
                          {
                            "investor_2-health_8_7_n": "yes"
                          },
                          {
                            "investor_2-health_8_8_a": "yes"
                          },
                          {
                            "investor_2-health_8_8_b": "yes"
                          },
                          {
                            "investor_2-health_8_8_c": "yes"
                          },
                          {
                            "investor_2-health_8_8_d": "yes"
                          },
                          {
                            "investor_2-health_8_9_a": "yes"
                          },
                          {
                            "investor_2-health_8_9_b": "yes"
                          },
                          {
                            "investor_2-health_8_9_c": "yes"
                          },
                          {
                            "investor_2-health_8_9_d": "yes"
                          },
                          {
                            "investor_2-health_8_9_e": "yes"
                          },
                          {
                            "investor_2-health_8_10_a": "yes"
                          },
                          {
                            "investor_2-health_8_10_b": "yes"
                          },
                          {
                            "investor_2-health_8_10_c": "yes"
                          },
                          {
                            "investor_2-health_8_10_d": "yes"
                          },
                          {
                            "investor_2-health_8_10_e": "yes"
                          }
                        ]
                      }
                    ]
                  }
                ]
              },
              {
                $and: [
                  {
                    "context.application_form": "17-8908"
                  },
                  {
                    $not: {
                      "investor_2-a8908_14_55": "yes"
                    }
                  }
                ]
              },
              {
                $and: [
                  {
                    "context.application_form": "17-8908"
                  },
                  {
                    $not: {
                      "investor_2-a8908_14_55": "yes"
                    }
                  }
                ]
              },
              {
                $and: [
                  {
                    "context.application_form": "17-8908"
                  },
                  {
                    $and: [
                      {
                        $not: {
                          "investor_2-a8908_14_55": "yes"
                        }
                      },
                      {
                        $or: [
                          {
                            "investor_2-a8908_14_57_m": "yes"
                          },
                          {
                            "investor_2-a8908_14_57_n": "yes"
                          }
                        ]
                      }
                    ]
                  }
                ]
              },
              {
                $and: [
                  {
                    "context.application_form": "17-8908"
                  },
                  {
                    "investor_2-age_ifl": {
                      $gte: 70
                    }
                  }
                ]
              }
            ]
          },
          next: "investor_2_medical_page"
        },
        {
          next: "investor_2_family_jump"
        }
      ],
      should_compile: ["data_entry", "investor_2"].includes(role_key)
    },
    {
      id: "investor_2_medical_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Application for life insurance (17-8921)",
      sidebar_section: "Investor 2 Medical History",
      sidebar_title: "Health questions",
      fields: [
        {
          id: "investor_2-medical_questions_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/medical_questions",
          fragment_params: {
            prefix: "investor_2",
            pipeline: "Investor 2",
            eim_prefix: "investor",
            has_eim: true,
            required: true,
            draft: false,
            is_client: is_client,
            is_joint_insured: true
          }
        }
      ],
      next: "investor_2_family_jump",
      should_compile: ["data_entry", "investor_2"].includes(role_key)
    },
    {
      id: "investor_2_family_jump",
      type: "jump",
      branches: [
        {
          condition: {
            $or: [
              {
                $and: [
                  {
                    "context.application_form": "17-8921"
                  },
                  {
                    $not: {
                      "investor_2-full_medical_exam": "yes"
                    }
                  }
                ]
              },
              {
                $and: [
                  {
                    "context.application_form": "17-8908"
                  },
                  {
                    $not: {
                      "investor_2-a8908_14_55": "yes"
                    }
                  }
                ]
              }
            ]
          },
          next: "investor_2_family_page"
        },
        {
          next: "investor_2_consent_page"
        }
      ],
      should_compile: role_key === "investor_2"
    },
    {
      id: "investor_2_family_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Application for life insurance (17-8921)",
      sidebar_section: "Investor 2 Medical History",
      sidebar_title: "Build and family history",
      fields: [
        {
          id: "investor_2-family_history_list_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/family_history_list",
          fragment_params: {
            prefix: "investor_2",
            pipeline: "Investor 2",
            eim_prefix: "investor",
            has_eim: true,
            required: true,
            draft: false,
            is_client: is_client,
            is_joint_insured: true
          }
        }
      ],
      next: "investor_2_consent_page",
      should_compile: role_key === "investor_2"
    },
    {
      id: "investor_2-review_and_sign_fragment",
      type: "fragment_inclusion",
      fragment_name: "local-fragments/review_and_sign",
      fragment_params: {
        role_key: "investor_2"
      },
      should_compile: role_key === "investor_2"
    },
    {
      id: "investor_2_family_jump",
      type: "jump",
      branches: [
        {
          condition: {
            $or: [
              {
                $and: [
                  {
                    "context.application_form": "17-8921"
                  },
                  {
                    $not: {
                      "investor_2-full_medical_exam": "yes"
                    }
                  }
                ]
              },
              {
                $and: [
                  {
                    "context.application_form": "17-8908"
                  },
                  {
                    $not: {
                      "investor_2-a8908_14_55": "yes"
                    }
                  }
                ]
              }
            ]
          },
          next: "investor_2_family_page"
        },
        {
          next: "children_jump"
        }
      ],
      should_compile: role_key === "data_entry"
    },
    {
      id: "investor_2_family_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Application for life insurance (17-8921)",
      sidebar_section: "Investor 2 Medical History",
      sidebar_title: "Build and family history",
      fields: [
        {
          id: "investor_2-family_history_list_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/family_history_list",
          fragment_params: {
            prefix: "investor_2",
            pipeline: "Investor 2",
            eim_prefix: "investor",
            has_eim: true,
            required: true,
            draft: false,
            is_client: is_client,
            is_joint_insured: true
          }
        }
      ],
      next: "children_jump",
      should_compile: role_key === "data_entry"
    },
    {
      id: "children_jump",
      type: "jump",
      branches: [
        {
          condition: {
            $or: [
              {
                $and: [
                  {
                    "context.policy-plan_type": {
                      $ne: "my_par_gift"
                    }
                  },
                  {
                    "context.application_form": "17-8921"
                  }
                ]
              },
              {
                $and: [
                  {
                    "context.application_form": "17-8908"
                  },
                  {
                    $or: [
                      {
                        "context.coverage.life": "life"
                      },
                      {
                        "context.coverage.critical_illness": "critical_illness"
                      }
                    ]
                  }
                ]
              }
            ]
          },
          next: "children_page"
        },
        {
          next: "ownership_page"
        }
      ],
      should_compile: ["data_entry", "investor_1"].includes(role_key)
    },
    {
      id: "children_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Application for life insurance (17-8921)",
      sidebar_section: "Children",
      sidebar_title: "Children to be insured",
      fields: [
        {
          id: "policy-child_list_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/child_list",
          fragment_params: {
            prefix: "policy",
            pipeline: "Policy",
            eim_prefix: "policy",
            has_eim: true,
            required: true,
            draft: false,
            is_client: is_client
          }
        },
        {
          id: "child_policy_owner-person_identity_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/person_identity",
          fragment_params: {
            prefix: "child_policy_owner",
            party: "child_policy_owner",
            pipeline: "Policy",
            eim_prefix: "policy",
            has_eim: true,
            required: true,
            draft: false,
            is_client: is_client
          }
        },
        {
          id: "child_policy_owner-contact_information_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/contact_information",
          fragment_params: {
            prefix: "child_policy_owner",
            party: "child_policy_owner",
            pipeline: "Policy",
            eim_prefix: "policy",
            has_eim: true,
            required: true,
            draft: false,
            is_client: is_client
          }
        }
      ],
      next: "children_details_jump",
      should_compile: ["data_entry", "investor_1"].includes(role_key)
    },
    {
      id: "children_details_jump",
      type: "jump",
      branches: [
        {
          condition: {
            $or: [
              {
                $and: [
                  {
                    "context.application_form": "17-8921"
                  },
                  {
                    "policy-children_added": "yes"
                  }
                ]
              },
              {
                $and: [
                  {
                    "context.application_form": "17-8921"
                  },
                  {
                    "policy-children_added": "yes"
                  }
                ]
              },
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
                                $and: [
                                  {
                                    "policy-children_added": "yes"
                                  },
                                  {
                                    "policy-children_count": {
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
                                "child_1-a8908_ci": "yes"
                              }
                            ]
                          },
                          {
                            "child_1-a8908_ci_amount": "over_25k"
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
                                    "policy-children_added": "yes"
                                  },
                                  {
                                    "policy-children_count": {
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
                                "child_2-a8908_ci": "yes"
                              }
                            ]
                          },
                          {
                            "child_2-a8908_ci_amount": "over_25k"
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
                                    "policy-children_added": "yes"
                                  },
                                  {
                                    "policy-children_count": {
                                      $in: [
                                        "3",
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                "child_3-a8908_ci": "yes"
                              }
                            ]
                          },
                          {
                            "child_3-a8908_ci_amount": "over_25k"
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
                                    "policy-children_added": "yes"
                                  },
                                  {
                                    "policy-children_count": {
                                      $in: [
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                "child_4-a8908_ci": "yes"
                              }
                            ]
                          },
                          {
                            "child_4-a8908_ci_amount": "over_25k"
                          }
                        ]
                      }
                    ]
                  }
                ]
              },
              {
                $and: [
                  {
                    "context.application_form": "17-8908"
                  },
                  {
                    $or: [
                      {
                        $or: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    $and: [
                                      {
                                        "policy-children_added": "yes"
                                      },
                                      {
                                        "policy-children_count": {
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
                                    "child_1-a8908_ci": "yes"
                                  }
                                ]
                              },
                              {
                                "child_1-a8908_ci_amount": "over_25k"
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
                                        "policy-children_added": "yes"
                                      },
                                      {
                                        "policy-children_count": {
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
                                    "child_2-a8908_ci": "yes"
                                  }
                                ]
                              },
                              {
                                "child_2-a8908_ci_amount": "over_25k"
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
                                        "policy-children_added": "yes"
                                      },
                                      {
                                        "policy-children_count": {
                                          $in: [
                                            "3",
                                            "4"
                                          ]
                                        }
                                      }
                                    ]
                                  },
                                  {
                                    "child_3-a8908_ci": "yes"
                                  }
                                ]
                              },
                              {
                                "child_3-a8908_ci_amount": "over_25k"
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
                                        "policy-children_added": "yes"
                                      },
                                      {
                                        "policy-children_count": {
                                          $in: [
                                            "4"
                                          ]
                                        }
                                      }
                                    ]
                                  },
                                  {
                                    "child_4-a8908_ci": "yes"
                                  }
                                ]
                              },
                              {
                                "child_4-a8908_ci_amount": "over_25k"
                              }
                            ]
                          }
                        ]
                      },
                      {
                        $or: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    "policy-children_added": "yes"
                                  },
                                  {
                                    "policy-children_count": {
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
                                $or: [
                                  {
                                    $and: [
                                      {
                                        "child_1-a8908_ci": "yes"
                                      },
                                      {
                                        "child_1-a8908_ci_amount": "25k_or_less"
                                      }
                                    ]
                                  },
                                  {
                                    $and: [
                                      {
                                        "child_1-a8908_term_rider": "yes"
                                      },
                                      {
                                        $or: [
                                          {
                                            "child_1-a8908_ci": {
                                              $ne: "yes"
                                            }
                                          },
                                          {
                                            "child_1-a8908_ci_amount": {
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
                            $and: [
                              {
                                $and: [
                                  {
                                    "policy-children_added": "yes"
                                  },
                                  {
                                    "policy-children_count": {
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
                                $or: [
                                  {
                                    $and: [
                                      {
                                        "child_2-a8908_ci": "yes"
                                      },
                                      {
                                        "child_2-a8908_ci_amount": "25k_or_less"
                                      }
                                    ]
                                  },
                                  {
                                    $and: [
                                      {
                                        "child_2-a8908_term_rider": "yes"
                                      },
                                      {
                                        $or: [
                                          {
                                            "child_2-a8908_ci": {
                                              $ne: "yes"
                                            }
                                          },
                                          {
                                            "child_2-a8908_ci_amount": {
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
                            $and: [
                              {
                                $and: [
                                  {
                                    "policy-children_added": "yes"
                                  },
                                  {
                                    "policy-children_count": {
                                      $in: [
                                        "3",
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                $or: [
                                  {
                                    $and: [
                                      {
                                        "child_3-a8908_ci": "yes"
                                      },
                                      {
                                        "child_3-a8908_ci_amount": "25k_or_less"
                                      }
                                    ]
                                  },
                                  {
                                    $and: [
                                      {
                                        "child_3-a8908_term_rider": "yes"
                                      },
                                      {
                                        $or: [
                                          {
                                            "child_3-a8908_ci": {
                                              $ne: "yes"
                                            }
                                          },
                                          {
                                            "child_3-a8908_ci_amount": {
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
                            $and: [
                              {
                                $and: [
                                  {
                                    "policy-children_added": "yes"
                                  },
                                  {
                                    "policy-children_count": {
                                      $in: [
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                $or: [
                                  {
                                    $and: [
                                      {
                                        "child_4-a8908_ci": "yes"
                                      },
                                      {
                                        "child_4-a8908_ci_amount": "25k_or_less"
                                      }
                                    ]
                                  },
                                  {
                                    $and: [
                                      {
                                        "child_4-a8908_term_rider": "yes"
                                      },
                                      {
                                        $or: [
                                          {
                                            "child_4-a8908_ci": {
                                              $ne: "yes"
                                            }
                                          },
                                          {
                                            "child_4-a8908_ci_amount": {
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
                    ]
                  }
                ]
              }
            ]
          },
          next: "children_details_page"
        },
        {
          next: "child_1_jump"
        }
      ],
      should_compile: ["data_entry", "investor_1"].includes(role_key)
    },
    {
      id: "children_details_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Application for life insurance (17-8921)",
      sidebar_section: "Children",
      sidebar_title: "Children’s health",
      fields: [
        {
          id: "policy-children_details_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/children_details",
          fragment_params: {
            prefix: "policy",
            pipeline: "Policy",
            eim_prefix: "policy",
            has_eim: true,
            required: true,
            draft: false,
            is_client: is_client
          }
        }
      ],
      next: "child_1_jump",
      should_compile: ["data_entry", "investor_1"].includes(role_key)
    },
    {
      id: "child_1_jump",
      type: "jump",
      branches: [
        {
          condition: {
            $and: [
              {
                $and: [
                  {
                    $and: [
                      {
                        "policy-children_added": "yes"
                      },
                      {
                        "policy-children_count": {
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
                    "child_1-a8908_ci": "yes"
                  }
                ]
              },
              {
                "child_1-a8908_ci_amount": "over_25k"
              }
            ]
          },
          next: "child_1_full_page"
        },
        {
          condition: {
            $and: [
              {
                $and: [
                  {
                    "policy-children_added": "yes"
                  },
                  {
                    "policy-children_count": {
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
                $or: [
                  {
                    $and: [
                      {
                        "child_1-a8908_ci": "yes"
                      },
                      {
                        "child_1-a8908_ci_amount": "25k_or_less"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        "child_1-a8908_term_rider": "yes"
                      },
                      {
                        $or: [
                          {
                            "child_1-a8908_ci": {
                              $ne: "yes"
                            }
                          },
                          {
                            "child_1-a8908_ci_amount": {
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
          next: "child_1_short_page"
        },
        {
          next: "child_2_jump"
        }
      ],
      should_compile: ["data_entry", "investor_1"].includes(role_key)
    },
    {
      id: "child_1_full_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Application for life, critical illness and disability insurance (17-8908)",
      sidebar_section: "Children",
      sidebar_title: "Child 1: section 15",
      fields: [
        {
          id: "child_1-child_health_full_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/child_health_full",
          fragment_params: {
            prefix: "child_1",
            pipeline: "",
            eim_prefix: "child",
            has_eim: true,
            required: true,
            draft: false,
            is_client: is_client
          }
        }
      ],
      next: "child_2_jump",
      should_compile: ["data_entry", "investor_1"].includes(role_key)
    },
    {
      id: "child_1_short_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Application for life, critical illness and disability insurance (17-8908)",
      sidebar_section: "Children",
      sidebar_title: "Child 1: section 16",
      fields: [
        {
          id: "child_1-child_health_short_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/child_health_short",
          fragment_params: {
            prefix: "child_1",
            pipeline: "",
            eim_prefix: "child",
            has_eim: true,
            required: true,
            draft: false,
            is_client: is_client
          }
        }
      ],
      next: "child_2_jump",
      should_compile: ["data_entry", "investor_1"].includes(role_key)
    },
    {
      id: "child_2_jump",
      type: "jump",
      branches: [
        {
          condition: {
            $and: [
              {
                $and: [
                  {
                    $and: [
                      {
                        "policy-children_added": "yes"
                      },
                      {
                        "policy-children_count": {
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
                    "child_2-a8908_ci": "yes"
                  }
                ]
              },
              {
                "child_2-a8908_ci_amount": "over_25k"
              }
            ]
          },
          next: "child_2_full_page"
        },
        {
          condition: {
            $and: [
              {
                $and: [
                  {
                    "policy-children_added": "yes"
                  },
                  {
                    "policy-children_count": {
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
                $or: [
                  {
                    $and: [
                      {
                        "child_2-a8908_ci": "yes"
                      },
                      {
                        "child_2-a8908_ci_amount": "25k_or_less"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        "child_2-a8908_term_rider": "yes"
                      },
                      {
                        $or: [
                          {
                            "child_2-a8908_ci": {
                              $ne: "yes"
                            }
                          },
                          {
                            "child_2-a8908_ci_amount": {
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
          next: "child_2_short_page"
        },
        {
          next: "child_3_jump"
        }
      ],
      should_compile: ["data_entry", "investor_1"].includes(role_key)
    },
    {
      id: "child_2_full_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Application for life, critical illness and disability insurance (17-8908)",
      sidebar_section: "Children",
      sidebar_title: "Child 2: section 15",
      fields: [
        {
          id: "child_2-child_health_full_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/child_health_full",
          fragment_params: {
            prefix: "child_2",
            pipeline: "",
            eim_prefix: "child",
            has_eim: true,
            required: true,
            draft: false,
            is_client: is_client
          }
        }
      ],
      next: "child_3_jump",
      should_compile: ["data_entry", "investor_1"].includes(role_key)
    },
    {
      id: "child_2_short_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Application for life, critical illness and disability insurance (17-8908)",
      sidebar_section: "Children",
      sidebar_title: "Child 2: section 16",
      fields: [
        {
          id: "child_2-child_health_short_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/child_health_short",
          fragment_params: {
            prefix: "child_2",
            pipeline: "",
            eim_prefix: "child",
            has_eim: true,
            required: true,
            draft: false,
            is_client: is_client
          }
        }
      ],
      next: "child_3_jump",
      should_compile: ["data_entry", "investor_1"].includes(role_key)
    },
    {
      id: "child_3_jump",
      type: "jump",
      branches: [
        {
          condition: {
            $and: [
              {
                $and: [
                  {
                    $and: [
                      {
                        "policy-children_added": "yes"
                      },
                      {
                        "policy-children_count": {
                          $in: [
                            "3",
                            "4"
                          ]
                        }
                      }
                    ]
                  },
                  {
                    "child_3-a8908_ci": "yes"
                  }
                ]
              },
              {
                "child_3-a8908_ci_amount": "over_25k"
              }
            ]
          },
          next: "child_3_full_page"
        },
        {
          condition: {
            $and: [
              {
                $and: [
                  {
                    "policy-children_added": "yes"
                  },
                  {
                    "policy-children_count": {
                      $in: [
                        "3",
                        "4"
                      ]
                    }
                  }
                ]
              },
              {
                $or: [
                  {
                    $and: [
                      {
                        "child_3-a8908_ci": "yes"
                      },
                      {
                        "child_3-a8908_ci_amount": "25k_or_less"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        "child_3-a8908_term_rider": "yes"
                      },
                      {
                        $or: [
                          {
                            "child_3-a8908_ci": {
                              $ne: "yes"
                            }
                          },
                          {
                            "child_3-a8908_ci_amount": {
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
          next: "child_3_short_page"
        },
        {
          next: "child_4_jump"
        }
      ],
      should_compile: ["data_entry", "investor_1"].includes(role_key)
    },
    {
      id: "child_3_full_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Application for life, critical illness and disability insurance (17-8908)",
      sidebar_section: "Children",
      sidebar_title: "Child 3: section 15",
      fields: [
        {
          id: "child_3-child_health_full_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/child_health_full",
          fragment_params: {
            prefix: "child_3",
            pipeline: "",
            eim_prefix: "child",
            has_eim: true,
            required: true,
            draft: false,
            is_client: is_client
          }
        }
      ],
      next: "child_4_jump",
      should_compile: ["data_entry", "investor_1"].includes(role_key)
    },
    {
      id: "child_3_short_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Application for life, critical illness and disability insurance (17-8908)",
      sidebar_section: "Children",
      sidebar_title: "Child 3: section 16",
      fields: [
        {
          id: "child_3-child_health_short_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/child_health_short",
          fragment_params: {
            prefix: "child_3",
            pipeline: "",
            eim_prefix: "child",
            has_eim: true,
            required: true,
            draft: false,
            is_client: is_client
          }
        }
      ],
      next: "child_4_jump",
      should_compile: ["data_entry", "investor_1"].includes(role_key)
    },
    {
      id: "child_4_jump",
      type: "jump",
      branches: [
        {
          condition: {
            $and: [
              {
                $and: [
                  {
                    $and: [
                      {
                        "policy-children_added": "yes"
                      },
                      {
                        "policy-children_count": {
                          $in: [
                            "4"
                          ]
                        }
                      }
                    ]
                  },
                  {
                    "child_4-a8908_ci": "yes"
                  }
                ]
              },
              {
                "child_4-a8908_ci_amount": "over_25k"
              }
            ]
          },
          next: "child_4_full_page"
        },
        {
          condition: {
            $and: [
              {
                $and: [
                  {
                    "policy-children_added": "yes"
                  },
                  {
                    "policy-children_count": {
                      $in: [
                        "4"
                      ]
                    }
                  }
                ]
              },
              {
                $or: [
                  {
                    $and: [
                      {
                        "child_4-a8908_ci": "yes"
                      },
                      {
                        "child_4-a8908_ci_amount": "25k_or_less"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        "child_4-a8908_term_rider": "yes"
                      },
                      {
                        $or: [
                          {
                            "child_4-a8908_ci": {
                              $ne: "yes"
                            }
                          },
                          {
                            "child_4-a8908_ci_amount": {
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
          next: "child_4_short_page"
        },
        {
          next: "ownership_page"
        }
      ],
      should_compile: ["data_entry", "investor_1"].includes(role_key)
    },
    {
      id: "child_4_full_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Application for life, critical illness and disability insurance (17-8908)",
      sidebar_section: "Children",
      sidebar_title: "Child 4: section 15",
      fields: [
        {
          id: "child_4-child_health_full_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/child_health_full",
          fragment_params: {
            prefix: "child_4",
            pipeline: "",
            eim_prefix: "child",
            has_eim: true,
            required: true,
            draft: false,
            is_client: is_client
          }
        }
      ],
      next: "ownership_page",
      should_compile: ["data_entry", "investor_1"].includes(role_key)
    },
    {
      id: "child_4_short_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Application for life, critical illness and disability insurance (17-8908)",
      sidebar_section: "Children",
      sidebar_title: "Child 4: section 16",
      fields: [
        {
          id: "child_4-child_health_short_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/child_health_short",
          fragment_params: {
            prefix: "child_4",
            pipeline: "",
            eim_prefix: "child",
            has_eim: true,
            required: true,
            draft: false,
            is_client: is_client
          }
        }
      ],
      next: "ownership_page",
      should_compile: ["data_entry", "investor_1"].includes(role_key)
    },
    {
      id: "ownership_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Application for life insurance (17-8921)",
      sidebar_section: "Ownership",
      sidebar_title: "Owner",
      fields: [
        {
          id: "policy-ownership_details_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/ownership_details",
          fragment_params: {
            prefix: "policy",
            pipeline: "Policy",
            eim_prefix: "policy",
            has_eim: true,
            required: true,
            draft: false,
            is_client: is_client
          }
        },
        {
          id: "owner-person_identity_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/person_identity",
          fragment_params: {
            prefix: "owner",
            party: "owner",
            pipeline: "Policy",
            eim_prefix: "policy",
            has_eim: true,
            required: true,
            draft: false,
            is_client: is_client
          }
        },
        {
          id: "owner-contact_information_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/contact_information",
          fragment_params: {
            prefix: "owner",
            party: "owner",
            pipeline: "Policy",
            eim_prefix: "policy",
            has_eim: true,
            required: true,
            draft: false,
            is_client: is_client
          }
        },
        {
          id: "owner-tax_residency_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/tax_residency",
          fragment_params: {
            prefix: "owner",
            party: "owner",
            pipeline: "Policy",
            eim_prefix: "policy",
            has_eim: true,
            required: true,
            draft: false,
            is_client: is_client
          }
        },
        {
          id: "owner-financial_profile_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/financial_profile",
          fragment_params: {
            prefix: "owner",
            party: "owner",
            pipeline: "Policy",
            eim_prefix: "policy",
            has_eim: true,
            required: true,
            draft: false,
            is_client: is_client
          }
        },
        {
          id: "joint_owner-person_identity_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/person_identity",
          fragment_params: {
            prefix: "joint_owner",
            party: "joint_owner",
            pipeline: "Policy",
            eim_prefix: "policy",
            has_eim: true,
            required: true,
            draft: false,
            is_client: is_client
          }
        },
        {
          id: "joint_owner-contact_information_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/contact_information",
          fragment_params: {
            prefix: "joint_owner",
            party: "joint_owner",
            pipeline: "Policy",
            eim_prefix: "policy",
            has_eim: true,
            required: true,
            draft: false,
            is_client: is_client
          }
        },
        {
          id: "joint_owner-tax_residency_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/tax_residency",
          fragment_params: {
            prefix: "joint_owner",
            party: "joint_owner",
            pipeline: "Policy",
            eim_prefix: "policy",
            has_eim: true,
            required: true,
            draft: false,
            is_client: is_client
          }
        },
        {
          id: "joint_owner-financial_profile_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/financial_profile",
          fragment_params: {
            prefix: "joint_owner",
            party: "joint_owner",
            pipeline: "Policy",
            eim_prefix: "policy",
            has_eim: true,
            required: true,
            draft: false,
            is_client: is_client
          }
        },
        {
          id: "policy-entity_information_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/entity_information",
          fragment_params: {
            prefix: "policy",
            pipeline: "Policy",
            eim_prefix: "policy",
            has_eim: true,
            required: true,
            draft: false,
            is_client: is_client
          }
        },
        {
          id: "policy-ownership_succession_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/ownership_succession",
          fragment_params: {
            prefix: "policy",
            pipeline: "Policy",
            eim_prefix: "policy",
            has_eim: true,
            required: true,
            draft: false,
            is_client: is_client
          }
        }
      ],
      next: "owner_verification_jump",
      should_compile: ["data_entry", "investor_1"].includes(role_key)
    },
    {
      id: "owner_verification_jump",
      type: "jump",
      branches: [
        {
          condition: {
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
                $and: [
                  {
                    "context.application_form": "17-8908"
                  },
                  {
                    $or: [
                      {
                        "owner-type": "as_named"
                      },
                      {
                        $and: [
                          {
                            "policy-joint_owner": "yes"
                          },
                          {
                            "joint_owner-type": "as_named"
                          }
                        ]
                      }
                    ]
                  }
                ]
              }
            ]
          },
          next: "owner_verification_page"
        },
        {
          next: "insurance_purpose_page"
        }
      ],
      should_compile: ["data_entry", "investor_1"].includes(role_key)
    },
    {
      id: "owner_verification_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Application for life insurance (17-8921)",
      sidebar_section: "Ownership",
      sidebar_title: "Owner verification",
      fields: [
        {
          id: "owner-identity_verification_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/identity_verification",
          fragment_params: {
            prefix: "owner",
            party: "owner",
            pipeline: "Policy",
            eim_prefix: "policy",
            has_eim: true,
            required: true,
            draft: false,
            is_client: is_client
          }
        },
        {
          id: "owner-employment_and_income_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/employment_and_income",
          fragment_params: {
            prefix: "owner",
            party: "owner",
            pipeline: "Policy",
            eim_prefix: "policy",
            has_eim: true,
            required: true,
            draft: false,
            is_client: is_client
          }
        },
        {
          id: "joint_owner-identity_verification_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/identity_verification",
          fragment_params: {
            prefix: "joint_owner",
            party: "joint_owner",
            pipeline: "Policy",
            eim_prefix: "policy",
            has_eim: true,
            required: true,
            draft: false,
            is_client: is_client
          }
        },
        {
          id: "joint_owner-employment_and_income_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/employment_and_income",
          fragment_params: {
            prefix: "joint_owner",
            party: "joint_owner",
            pipeline: "Policy",
            eim_prefix: "policy",
            has_eim: true,
            required: true,
            draft: false,
            is_client: is_client
          }
        },
        {
          id: "policy-third_party_determination_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/third_party_determination",
          fragment_params: {
            prefix: "policy",
            pipeline: "Policy",
            eim_prefix: "policy",
            has_eim: true,
            required: true,
            draft: false,
            is_client: is_client
          }
        }
      ],
      next: "insurance_purpose_page",
      should_compile: ["data_entry", "investor_1"].includes(role_key)
    },
    {
      id: "insurance_purpose_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Application for life insurance (17-8921)",
      sidebar_section: "Ownership",
      sidebar_title: "Purpose of the insurance",
      fields: [
        {
          id: "policy-insurance_purpose_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/insurance_purpose",
          fragment_params: {
            prefix: "policy",
            pipeline: "Policy",
            eim_prefix: "policy",
            has_eim: true,
            required: true,
            draft: false,
            is_client: is_client
          }
        }
      ],
      next: "waiver_jump",
      should_compile: ["data_entry", "investor_1"].includes(role_key)
    },
    {
      id: "waiver_jump",
      type: "jump",
      branches: [
        {
          condition: {
            "context.policy-plan_type": {
              $ne: "my_par_gift"
            }
          },
          next: "waiver_page"
        },
        {
          next: "beneficiaries_page"
        }
      ],
      should_compile: ["data_entry", "investor_1"].includes(role_key)
    },
    {
      id: "waiver_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Application for life insurance (17-8921)",
      sidebar_section: "Waiver Benefit",
      fields: [
        {
          id: "policy-waiver_benefit_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/waiver_benefit",
          fragment_params: {
            prefix: "policy",
            pipeline: "Policy",
            eim_prefix: "policy",
            has_eim: true,
            required: true,
            draft: false,
            is_client: is_client
          }
        },
        {
          id: "payor-person_identity_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/person_identity",
          fragment_params: {
            prefix: "payor",
            party: "payor",
            pipeline: "Policy",
            eim_prefix: "policy",
            has_eim: true,
            required: true,
            draft: false,
            is_client: is_client
          }
        },
        {
          id: "payor-contact_information_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/contact_information",
          fragment_params: {
            prefix: "payor",
            party: "payor",
            pipeline: "Policy",
            eim_prefix: "policy",
            has_eim: true,
            required: true,
            draft: false,
            is_client: is_client
          }
        },
        {
          id: "policy-waiver_health_questions_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/waiver_health_questions",
          fragment_params: {
            prefix: "policy",
            pipeline: "Policy",
            eim_prefix: "policy",
            has_eim: true,
            required: true,
            draft: false,
            is_client: is_client
          }
        }
      ],
      next: "beneficiaries_page",
      should_compile: ["data_entry", "investor_1"].includes(role_key)
    },
    {
      id: "beneficiaries_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Application for life insurance (17-8921)",
      sidebar_section: "Beneficiaries",
      fields: [
        {
          id: "policy-beneficiary_options_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/beneficiary_options",
          fragment_params: {
            prefix: "policy",
            pipeline: "Policy",
            eim_prefix: "policy",
            has_eim: true,
            required: true,
            draft: false,
            is_client: is_client
          }
        },
        {
          id: "policy-beneficiary_list_primary_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/beneficiary_list",
          fragment_params: {
            prefix: "policy",
            pipeline: "Policy",
            eim_prefix: "policy",
            has_eim: true,
            required: true,
            draft: false,
            is_client: is_client,
            key: "primary"
          }
        },
        {
          id: "policy-beneficiary_list_contingent_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/beneficiary_list",
          fragment_params: {
            prefix: "policy",
            pipeline: "Policy",
            eim_prefix: "policy",
            has_eim: true,
            required: true,
            draft: false,
            is_client: is_client,
            key: "contingent"
          }
        },
        {
          id: "policy-beneficiary_list_add_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/beneficiary_list",
          fragment_params: {
            prefix: "policy",
            pipeline: "Policy",
            eim_prefix: "policy",
            has_eim: true,
            required: true,
            draft: false,
            is_client: is_client,
            key: "add"
          }
        },
        {
          id: "policy-beneficiary_list_rider_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/beneficiary_list",
          fragment_params: {
            prefix: "policy",
            pipeline: "Policy",
            eim_prefix: "policy",
            has_eim: true,
            required: true,
            draft: false,
            is_client: is_client,
            key: "rider"
          }
        },
        {
          id: "policy-beneficiary_list_ul_account_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/beneficiary_list",
          fragment_params: {
            prefix: "policy",
            pipeline: "Policy",
            eim_prefix: "policy",
            has_eim: true,
            required: true,
            draft: false,
            is_client: is_client,
            key: "ul_account"
          }
        },
        {
          id: "trustee-person_identity_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/person_identity",
          fragment_params: {
            prefix: "trustee",
            party: "trustee",
            pipeline: "Policy",
            eim_prefix: "policy",
            has_eim: true,
            required: true,
            draft: false,
            is_client: is_client
          }
        }
      ],
      next: "payment_page",
      should_compile: ["data_entry", "investor_1"].includes(role_key)
    },
    {
      id: "payment_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Application for life insurance (17-8921)",
      sidebar_section: "Payment",
      sidebar_title: "Premium payments",
      fields: [
        {
          id: "policy-payment_details_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/payment_details",
          fragment_params: {
            prefix: "policy",
            pipeline: "Policy",
            eim_prefix: "policy",
            has_eim: true,
            required: true,
            draft: false,
            is_client: is_client
          }
        }
      ],
      next: "bank_account_jump",
      should_compile: ["data_entry", "investor_1"].includes(role_key)
    },
    {
      id: "bank_account_jump",
      type: "jump",
      branches: [
        {
          condition: {
            "policy-uses_bank_account": "yes"
          },
          next: "bank_account_page"
        },
        {
          next: "replacement_page"
        }
      ],
      should_compile: ["data_entry", "investor_1"].includes(role_key)
    },
    {
      id: "bank_account_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Application for life insurance (17-8921)",
      sidebar_section: "Payment",
      sidebar_title: "Bank account",
      fields: [
        {
          id: "policy-bank_account_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/bank_account",
          fragment_params: {
            prefix: "policy",
            pipeline: "Policy",
            eim_prefix: "policy",
            has_eim: true,
            required: true,
            draft: false,
            is_client: is_client
          }
        }
      ],
      next: "replacement_page",
      should_compile: ["data_entry", "investor_1"].includes(role_key)
    },
    {
      id: "replacement_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Application for life insurance (17-8921)",
      sidebar_section: "Payment",
      sidebar_title: "Replacing a policy",
      fields: [
        {
          id: "policy-replacement_details_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/replacement_details",
          fragment_params: {
            prefix: "policy",
            pipeline: "Policy",
            eim_prefix: "policy",
            has_eim: true,
            required: true,
            draft: false,
            is_client: is_client
          }
        }
      ],
      next: "temporary_insurance_jump",
      should_compile: ["data_entry", "investor_1"].includes(role_key)
    },
    {
      id: "temporary_insurance_jump",
      type: "jump",
      branches: [
        {
          condition: {
            "policy-initial_payment": "yes"
          },
          next: "temporary_insurance_page"
        },
        {
          next: "consents_page"
        }
      ],
      should_compile: ["data_entry", "investor_1"].includes(role_key)
    },
    {
      id: "temporary_insurance_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Application for life insurance (17-8921)",
      sidebar_section: "Payment",
      sidebar_title: "Temporary insurance",
      fields: [
        {
          id: "policy-temporary_coverage_questions_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/temporary_coverage_questions",
          fragment_params: {
            prefix: "policy",
            pipeline: "Policy",
            eim_prefix: "policy",
            has_eim: true,
            required: true,
            draft: false,
            is_client: is_client
          }
        }
      ],
      next: "consents_page",
      should_compile: ["data_entry", "investor_1"].includes(role_key)
    },
    {
      id: "consents_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Application for life insurance (17-8921)",
      sidebar_section: "Consents and Signing",
      sidebar_title: "Consents and witness",
      fields: [
        {
          id: "policy-advisor_consent_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/advisor_consent",
          fragment_params: {
            prefix: "policy",
            pipeline: "Policy",
            eim_prefix: "policy",
            has_eim: true,
            required: true,
            draft: false,
            is_client: is_client
          }
        }
      ],
      next: "investor_1_signing_location_page",
      should_compile: role_key === "investor_1"
    },
    {
      id: "investor_1-review_and_sign_fragment",
      type: "fragment_inclusion",
      fragment_name: "local-fragments/review_and_sign",
      fragment_params: {
        role_key: "investor_1"
      },
      should_compile: role_key === "investor_1"
    },
    {
      id: "consents_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Application for life insurance (17-8921)",
      sidebar_section: "Consents and Signing",
      sidebar_title: "Consents and witness",
      fields: [
        {
          id: "policy-advisor_consent_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/advisor_consent",
          fragment_params: {
            prefix: "policy",
            pipeline: "Policy",
            eim_prefix: "policy",
            has_eim: true,
            required: true,
            draft: false,
            is_client: is_client
          }
        }
      ],
      next: "review_page",
      should_compile: role_key === "data_entry"
    },
    {
      id: "draft_general_information_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Application for life insurance (17-8921)",
      sidebar_section: "General Information",
      fields: [
        {
          id: "draft-policy-general_information_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/general_information",
          fragment_params: {
            prefix: "policy",
            pipeline: "Policy",
            eim_prefix: "policy",
            has_eim: false,
            required: true,
            draft: true,
            is_client: is_client
          }
        }
      ],
      next: "draft_investor_1_identity_page",
      should_compile: role_key === "data_entry"
    },
    {
      id: "draft_investor_1_identity_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Application for life insurance (17-8921)",
      sidebar_section: "Investor 1 Personal Information",
      sidebar_title: "Identity and contact",
      fields: [
        {
          id: "draft-investor_1-person_identity_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/person_identity",
          fragment_params: {
            prefix: "draft-investor_1",
            pipeline: "Investor 1",
            eim_prefix: "investor",
            has_eim: false,
            required: true,
            draft: true,
            is_client: is_client,
            is_joint_insured: false
          }
        },
        {
          id: "draft-investor_1-contact_information_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/contact_information",
          fragment_params: {
            prefix: "draft-investor_1",
            pipeline: "Investor 1",
            eim_prefix: "investor",
            has_eim: false,
            required: true,
            draft: true,
            is_client: is_client,
            is_joint_insured: false
          }
        }
      ],
      next: "draft_investor_1_background_page",
      should_compile: role_key === "data_entry"
    },
    {
      id: "draft_investor_1_background_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Application for life insurance (17-8921)",
      sidebar_section: "Investor 1 Personal Information",
      sidebar_title: "Language, birthplace and residency",
      fields: [
        {
          id: "draft-investor_1-language_and_presence_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/language_and_presence",
          fragment_params: {
            prefix: "draft-investor_1",
            pipeline: "Investor 1",
            eim_prefix: "investor",
            has_eim: false,
            required: true,
            draft: true,
            is_client: is_client,
            is_joint_insured: false
          }
        },
        {
          id: "draft-investor_1-residency_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/residency",
          fragment_params: {
            prefix: "draft-investor_1",
            pipeline: "Investor 1",
            eim_prefix: "investor",
            has_eim: false,
            required: true,
            draft: true,
            is_client: is_client,
            is_joint_insured: false
          }
        }
      ],
      next: "draft_investor_1_employment_page",
      should_compile: role_key === "data_entry"
    },
    {
      id: "draft_investor_1_employment_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Application for life insurance (17-8921)",
      sidebar_section: "Investor 1 Financial Information",
      sidebar_title: "Employment and finances",
      fields: [
        {
          id: "draft-investor_1-employment_and_income_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/employment_and_income",
          fragment_params: {
            prefix: "draft-investor_1",
            pipeline: "Investor 1",
            eim_prefix: "investor",
            has_eim: false,
            required: true,
            draft: true,
            is_client: is_client,
            is_joint_insured: false
          }
        },
        {
          id: "draft-investor_1-financial_profile_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/financial_profile",
          fragment_params: {
            prefix: "draft-investor_1",
            pipeline: "Investor 1",
            eim_prefix: "investor",
            has_eim: false,
            required: true,
            draft: true,
            is_client: is_client,
            is_joint_insured: false
          }
        }
      ],
      next: "draft_investor_1_insurance_history_page",
      should_compile: role_key === "data_entry"
    },
    {
      id: "draft_investor_1_insurance_history_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Application for life insurance (17-8921)",
      sidebar_section: "Investor 1 Financial Information",
      sidebar_title: "Insurance history",
      fields: [
        {
          id: "draft-investor_1-insurance_history_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/insurance_history",
          fragment_params: {
            prefix: "draft-investor_1",
            pipeline: "Investor 1",
            eim_prefix: "investor",
            has_eim: false,
            required: true,
            draft: true,
            is_client: is_client,
            is_joint_insured: false
          }
        }
      ],
      next: "draft_investor_1_disability_jump",
      should_compile: role_key === "data_entry"
    },
    {
      id: "draft_investor_1_disability_jump",
      type: "jump",
      branches: [
        {
          condition: {
            $and: [
              {
                "context.application_form": "17-8908"
              },
              {
                "context.coverage.disability": "disability"
              }
            ]
          },
          next: "draft_investor_1_disability_page"
        },
        {
          next: "draft_investor_1_lifestyle_page"
        }
      ],
      should_compile: role_key === "data_entry"
    },
    {
      id: "draft_investor_1_disability_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Application for life, critical illness and disability insurance (17-8908)",
      sidebar_section: "Investor 1 Disability Insurance",
      sidebar_title: "Occupation and duties",
      fields: [
        {
          id: "draft-investor_1-disability_profile_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/disability_profile",
          fragment_params: {
            prefix: "draft-investor_1",
            pipeline: "Investor 1",
            eim_prefix: "investor",
            has_eim: false,
            required: true,
            draft: true,
            is_client: is_client,
            is_joint_insured: false
          }
        }
      ],
      next: "draft_investor_1_lifestyle_page",
      should_compile: role_key === "data_entry"
    },
    {
      id: "draft_investor_1_lifestyle_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Application for life insurance (17-8921)",
      sidebar_section: "Investor 1 Lifestyle",
      sidebar_title: "Tobacco, alcohol and drugs",
      fields: [
        {
          id: "draft-investor_1-lifestyle_questions_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/lifestyle_questions",
          fragment_params: {
            prefix: "draft-investor_1",
            pipeline: "Investor 1",
            eim_prefix: "investor",
            has_eim: false,
            required: true,
            draft: true,
            is_client: is_client,
            is_joint_insured: false
          }
        }
      ],
      next: "draft_investor_1_measures_page",
      should_compile: role_key === "data_entry"
    },
    {
      id: "draft_investor_1_measures_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Application for life insurance (17-8921)",
      sidebar_section: "Investor 1 Medical History",
      sidebar_title: "Healthcare provider",
      fields: [
        {
          id: "draft-investor_1-provider_and_measures_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/provider_and_measures",
          fragment_params: {
            prefix: "draft-investor_1",
            pipeline: "Investor 1",
            eim_prefix: "investor",
            has_eim: false,
            required: true,
            draft: true,
            is_client: is_client,
            is_joint_insured: false
          }
        }
      ],
      next: "draft_investor_1_medical_jump",
      should_compile: role_key === "data_entry"
    },
    {
      id: "draft_investor_1_medical_jump",
      type: "jump",
      branches: [
        {
          condition: {
            $or: [
              {
                $and: [
                  {
                    "context.application_form": "17-8921"
                  },
                  {
                    $not: {
                      "draft-investor_1-full_medical_exam": "yes"
                    }
                  }
                ]
              },
              {
                $and: [
                  {
                    "context.application_form": "17-8921"
                  },
                  {
                    $and: [
                      {
                        $not: {
                          "draft-investor_1-full_medical_exam": "yes"
                        }
                      },
                      {
                        $or: [
                          {
                            "draft-investor_1-health_8_7_a": "yes"
                          },
                          {
                            "draft-investor_1-health_8_7_b": "yes"
                          },
                          {
                            "draft-investor_1-health_8_7_c": "yes"
                          },
                          {
                            "draft-investor_1-health_8_7_d": "yes"
                          },
                          {
                            "draft-investor_1-health_8_7_e": "yes"
                          },
                          {
                            "draft-investor_1-health_8_7_f": "yes"
                          },
                          {
                            "draft-investor_1-health_8_7_g": "yes"
                          },
                          {
                            "draft-investor_1-health_8_7_h": "yes"
                          },
                          {
                            "draft-investor_1-health_8_7_i": "yes"
                          },
                          {
                            "draft-investor_1-health_8_7_j": "yes"
                          },
                          {
                            "draft-investor_1-health_8_7_k": "yes"
                          },
                          {
                            "draft-investor_1-health_8_7_l": "yes"
                          },
                          {
                            "draft-investor_1-health_8_7_m": "yes"
                          },
                          {
                            "draft-investor_1-health_8_7_n": "yes"
                          },
                          {
                            "draft-investor_1-health_8_8_a": "yes"
                          },
                          {
                            "draft-investor_1-health_8_8_b": "yes"
                          },
                          {
                            "draft-investor_1-health_8_8_c": "yes"
                          },
                          {
                            "draft-investor_1-health_8_8_d": "yes"
                          },
                          {
                            "draft-investor_1-health_8_9_a": "yes"
                          },
                          {
                            "draft-investor_1-health_8_9_b": "yes"
                          },
                          {
                            "draft-investor_1-health_8_9_c": "yes"
                          },
                          {
                            "draft-investor_1-health_8_9_d": "yes"
                          },
                          {
                            "draft-investor_1-health_8_9_e": "yes"
                          },
                          {
                            "draft-investor_1-health_8_10_a": "yes"
                          },
                          {
                            "draft-investor_1-health_8_10_b": "yes"
                          },
                          {
                            "draft-investor_1-health_8_10_c": "yes"
                          },
                          {
                            "draft-investor_1-health_8_10_d": "yes"
                          },
                          {
                            "draft-investor_1-health_8_10_e": "yes"
                          }
                        ]
                      }
                    ]
                  }
                ]
              },
              {
                $and: [
                  {
                    "context.application_form": "17-8908"
                  },
                  {
                    $not: {
                      "draft-investor_1-a8908_14_55": "yes"
                    }
                  }
                ]
              },
              {
                $and: [
                  {
                    "context.application_form": "17-8908"
                  },
                  {
                    $not: {
                      "draft-investor_1-a8908_14_55": "yes"
                    }
                  }
                ]
              },
              {
                $and: [
                  {
                    "context.application_form": "17-8908"
                  },
                  {
                    $and: [
                      {
                        $not: {
                          "draft-investor_1-a8908_14_55": "yes"
                        }
                      },
                      {
                        $or: [
                          {
                            "draft-investor_1-a8908_14_57_m": "yes"
                          },
                          {
                            "draft-investor_1-a8908_14_57_n": "yes"
                          }
                        ]
                      }
                    ]
                  }
                ]
              },
              {
                $and: [
                  {
                    "context.application_form": "17-8908"
                  },
                  {
                    "draft-investor_1-age_ifl": {
                      $gte: 70
                    }
                  }
                ]
              }
            ]
          },
          next: "draft_investor_1_medical_page"
        },
        {
          next: "draft_investor_1_family_jump"
        }
      ],
      should_compile: role_key === "data_entry"
    },
    {
      id: "draft_investor_1_medical_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Application for life insurance (17-8921)",
      sidebar_section: "Investor 1 Medical History",
      sidebar_title: "Health questions",
      fields: [
        {
          id: "draft-investor_1-medical_questions_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/medical_questions",
          fragment_params: {
            prefix: "draft-investor_1",
            pipeline: "Investor 1",
            eim_prefix: "investor",
            has_eim: false,
            required: true,
            draft: true,
            is_client: is_client,
            is_joint_insured: false
          }
        }
      ],
      next: "draft_investor_1_family_jump",
      should_compile: role_key === "data_entry"
    },
    {
      id: "draft_investor_1_family_jump",
      type: "jump",
      branches: [
        {
          condition: {
            $or: [
              {
                $and: [
                  {
                    "context.application_form": "17-8921"
                  },
                  {
                    $not: {
                      "draft-investor_1-full_medical_exam": "yes"
                    }
                  }
                ]
              },
              {
                $and: [
                  {
                    "context.application_form": "17-8908"
                  },
                  {
                    $not: {
                      "draft-investor_1-a8908_14_55": "yes"
                    }
                  }
                ]
              }
            ]
          },
          next: "draft_investor_1_family_page"
        },
        {
          next: "draft_investor_2_jump"
        }
      ],
      should_compile: role_key === "data_entry"
    },
    {
      id: "draft_investor_1_family_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Application for life insurance (17-8921)",
      sidebar_section: "Investor 1 Medical History",
      sidebar_title: "Build and family history",
      fields: [
        {
          id: "draft-investor_1-family_history_list_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/family_history_list",
          fragment_params: {
            prefix: "draft-investor_1",
            pipeline: "Investor 1",
            eim_prefix: "investor",
            has_eim: false,
            required: true,
            draft: true,
            is_client: is_client,
            is_joint_insured: false
          }
        }
      ],
      next: "draft_investor_2_jump",
      should_compile: role_key === "data_entry"
    },
    {
      id: "draft_investor_2_jump",
      type: "jump",
      branches: [
        {
          condition: {
            "context.second_insured": "yes"
          },
          next: "draft_investor_2_identity_page"
        },
        {
          next: "draft_children_jump"
        }
      ],
      should_compile: role_key === "data_entry"
    },
    {
      id: "draft_investor_2_identity_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Application for life insurance (17-8921)",
      sidebar_section: "Investor 2 Personal Information",
      sidebar_title: "Identity and contact",
      fields: [
        {
          id: "draft-investor_2-person_identity_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/person_identity",
          fragment_params: {
            prefix: "draft-investor_2",
            pipeline: "Investor 2",
            eim_prefix: "investor",
            has_eim: false,
            required: true,
            draft: true,
            is_client: is_client,
            is_joint_insured: true
          }
        },
        {
          id: "draft-investor_2-contact_information_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/contact_information",
          fragment_params: {
            prefix: "draft-investor_2",
            pipeline: "Investor 2",
            eim_prefix: "investor",
            has_eim: false,
            required: true,
            draft: true,
            is_client: is_client,
            is_joint_insured: true
          }
        }
      ],
      next: "draft_investor_2_background_page",
      should_compile: role_key === "data_entry"
    },
    {
      id: "draft_investor_2_background_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Application for life insurance (17-8921)",
      sidebar_section: "Investor 2 Personal Information",
      sidebar_title: "Language, birthplace and residency",
      fields: [
        {
          id: "draft-investor_2-language_and_presence_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/language_and_presence",
          fragment_params: {
            prefix: "draft-investor_2",
            pipeline: "Investor 2",
            eim_prefix: "investor",
            has_eim: false,
            required: true,
            draft: true,
            is_client: is_client,
            is_joint_insured: true
          }
        },
        {
          id: "draft-investor_2-residency_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/residency",
          fragment_params: {
            prefix: "draft-investor_2",
            pipeline: "Investor 2",
            eim_prefix: "investor",
            has_eim: false,
            required: true,
            draft: true,
            is_client: is_client,
            is_joint_insured: true
          }
        }
      ],
      next: "draft_investor_2_employment_page",
      should_compile: role_key === "data_entry"
    },
    {
      id: "draft_investor_2_employment_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Application for life insurance (17-8921)",
      sidebar_section: "Investor 2 Financial Information",
      sidebar_title: "Employment and finances",
      fields: [
        {
          id: "draft-investor_2-employment_and_income_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/employment_and_income",
          fragment_params: {
            prefix: "draft-investor_2",
            pipeline: "Investor 2",
            eim_prefix: "investor",
            has_eim: false,
            required: true,
            draft: true,
            is_client: is_client,
            is_joint_insured: true
          }
        },
        {
          id: "draft-investor_2-financial_profile_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/financial_profile",
          fragment_params: {
            prefix: "draft-investor_2",
            pipeline: "Investor 2",
            eim_prefix: "investor",
            has_eim: false,
            required: true,
            draft: true,
            is_client: is_client,
            is_joint_insured: true
          }
        }
      ],
      next: "draft_investor_2_insurance_history_page",
      should_compile: role_key === "data_entry"
    },
    {
      id: "draft_investor_2_insurance_history_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Application for life insurance (17-8921)",
      sidebar_section: "Investor 2 Financial Information",
      sidebar_title: "Insurance history",
      fields: [
        {
          id: "draft-investor_2-insurance_history_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/insurance_history",
          fragment_params: {
            prefix: "draft-investor_2",
            pipeline: "Investor 2",
            eim_prefix: "investor",
            has_eim: false,
            required: true,
            draft: true,
            is_client: is_client,
            is_joint_insured: true
          }
        }
      ],
      next: "draft_investor_2_lifestyle_page",
      should_compile: role_key === "data_entry"
    },
    {
      id: "draft_investor_2_lifestyle_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Application for life insurance (17-8921)",
      sidebar_section: "Investor 2 Lifestyle",
      sidebar_title: "Tobacco, alcohol and drugs",
      fields: [
        {
          id: "draft-investor_2-lifestyle_questions_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/lifestyle_questions",
          fragment_params: {
            prefix: "draft-investor_2",
            pipeline: "Investor 2",
            eim_prefix: "investor",
            has_eim: false,
            required: true,
            draft: true,
            is_client: is_client,
            is_joint_insured: true
          }
        }
      ],
      next: "draft_investor_2_measures_page",
      should_compile: role_key === "data_entry"
    },
    {
      id: "draft_investor_2_measures_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Application for life insurance (17-8921)",
      sidebar_section: "Investor 2 Medical History",
      sidebar_title: "Healthcare provider",
      fields: [
        {
          id: "draft-investor_2-provider_and_measures_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/provider_and_measures",
          fragment_params: {
            prefix: "draft-investor_2",
            pipeline: "Investor 2",
            eim_prefix: "investor",
            has_eim: false,
            required: true,
            draft: true,
            is_client: is_client,
            is_joint_insured: true
          }
        }
      ],
      next: "draft_investor_2_medical_jump",
      should_compile: role_key === "data_entry"
    },
    {
      id: "draft_investor_2_medical_jump",
      type: "jump",
      branches: [
        {
          condition: {
            $or: [
              {
                $and: [
                  {
                    "context.application_form": "17-8921"
                  },
                  {
                    $not: {
                      "draft-investor_2-full_medical_exam": "yes"
                    }
                  }
                ]
              },
              {
                $and: [
                  {
                    "context.application_form": "17-8921"
                  },
                  {
                    $and: [
                      {
                        $not: {
                          "draft-investor_2-full_medical_exam": "yes"
                        }
                      },
                      {
                        $or: [
                          {
                            "draft-investor_2-health_8_7_a": "yes"
                          },
                          {
                            "draft-investor_2-health_8_7_b": "yes"
                          },
                          {
                            "draft-investor_2-health_8_7_c": "yes"
                          },
                          {
                            "draft-investor_2-health_8_7_d": "yes"
                          },
                          {
                            "draft-investor_2-health_8_7_e": "yes"
                          },
                          {
                            "draft-investor_2-health_8_7_f": "yes"
                          },
                          {
                            "draft-investor_2-health_8_7_g": "yes"
                          },
                          {
                            "draft-investor_2-health_8_7_h": "yes"
                          },
                          {
                            "draft-investor_2-health_8_7_i": "yes"
                          },
                          {
                            "draft-investor_2-health_8_7_j": "yes"
                          },
                          {
                            "draft-investor_2-health_8_7_k": "yes"
                          },
                          {
                            "draft-investor_2-health_8_7_l": "yes"
                          },
                          {
                            "draft-investor_2-health_8_7_m": "yes"
                          },
                          {
                            "draft-investor_2-health_8_7_n": "yes"
                          },
                          {
                            "draft-investor_2-health_8_8_a": "yes"
                          },
                          {
                            "draft-investor_2-health_8_8_b": "yes"
                          },
                          {
                            "draft-investor_2-health_8_8_c": "yes"
                          },
                          {
                            "draft-investor_2-health_8_8_d": "yes"
                          },
                          {
                            "draft-investor_2-health_8_9_a": "yes"
                          },
                          {
                            "draft-investor_2-health_8_9_b": "yes"
                          },
                          {
                            "draft-investor_2-health_8_9_c": "yes"
                          },
                          {
                            "draft-investor_2-health_8_9_d": "yes"
                          },
                          {
                            "draft-investor_2-health_8_9_e": "yes"
                          },
                          {
                            "draft-investor_2-health_8_10_a": "yes"
                          },
                          {
                            "draft-investor_2-health_8_10_b": "yes"
                          },
                          {
                            "draft-investor_2-health_8_10_c": "yes"
                          },
                          {
                            "draft-investor_2-health_8_10_d": "yes"
                          },
                          {
                            "draft-investor_2-health_8_10_e": "yes"
                          }
                        ]
                      }
                    ]
                  }
                ]
              },
              {
                $and: [
                  {
                    "context.application_form": "17-8908"
                  },
                  {
                    $not: {
                      "draft-investor_2-a8908_14_55": "yes"
                    }
                  }
                ]
              },
              {
                $and: [
                  {
                    "context.application_form": "17-8908"
                  },
                  {
                    $not: {
                      "draft-investor_2-a8908_14_55": "yes"
                    }
                  }
                ]
              },
              {
                $and: [
                  {
                    "context.application_form": "17-8908"
                  },
                  {
                    $and: [
                      {
                        $not: {
                          "draft-investor_2-a8908_14_55": "yes"
                        }
                      },
                      {
                        $or: [
                          {
                            "draft-investor_2-a8908_14_57_m": "yes"
                          },
                          {
                            "draft-investor_2-a8908_14_57_n": "yes"
                          }
                        ]
                      }
                    ]
                  }
                ]
              },
              {
                $and: [
                  {
                    "context.application_form": "17-8908"
                  },
                  {
                    "draft-investor_2-age_ifl": {
                      $gte: 70
                    }
                  }
                ]
              }
            ]
          },
          next: "draft_investor_2_medical_page"
        },
        {
          next: "draft_investor_2_family_jump"
        }
      ],
      should_compile: role_key === "data_entry"
    },
    {
      id: "draft_investor_2_medical_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Application for life insurance (17-8921)",
      sidebar_section: "Investor 2 Medical History",
      sidebar_title: "Health questions",
      fields: [
        {
          id: "draft-investor_2-medical_questions_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/medical_questions",
          fragment_params: {
            prefix: "draft-investor_2",
            pipeline: "Investor 2",
            eim_prefix: "investor",
            has_eim: false,
            required: true,
            draft: true,
            is_client: is_client,
            is_joint_insured: true
          }
        }
      ],
      next: "draft_investor_2_family_jump",
      should_compile: role_key === "data_entry"
    },
    {
      id: "draft_investor_2_family_jump",
      type: "jump",
      branches: [
        {
          condition: {
            $or: [
              {
                $and: [
                  {
                    "context.application_form": "17-8921"
                  },
                  {
                    $not: {
                      "draft-investor_2-full_medical_exam": "yes"
                    }
                  }
                ]
              },
              {
                $and: [
                  {
                    "context.application_form": "17-8908"
                  },
                  {
                    $not: {
                      "draft-investor_2-a8908_14_55": "yes"
                    }
                  }
                ]
              }
            ]
          },
          next: "draft_investor_2_family_page"
        },
        {
          next: "draft_children_jump"
        }
      ],
      should_compile: role_key === "data_entry"
    },
    {
      id: "draft_investor_2_family_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Application for life insurance (17-8921)",
      sidebar_section: "Investor 2 Medical History",
      sidebar_title: "Build and family history",
      fields: [
        {
          id: "draft-investor_2-family_history_list_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/family_history_list",
          fragment_params: {
            prefix: "draft-investor_2",
            pipeline: "Investor 2",
            eim_prefix: "investor",
            has_eim: false,
            required: true,
            draft: true,
            is_client: is_client,
            is_joint_insured: true
          }
        }
      ],
      next: "draft_children_jump",
      should_compile: role_key === "data_entry"
    },
    {
      id: "draft_children_jump",
      type: "jump",
      branches: [
        {
          condition: {
            $or: [
              {
                $and: [
                  {
                    "context.policy-plan_type": {
                      $ne: "my_par_gift"
                    }
                  },
                  {
                    "context.application_form": "17-8921"
                  }
                ]
              },
              {
                $and: [
                  {
                    "context.application_form": "17-8908"
                  },
                  {
                    $or: [
                      {
                        "context.coverage.life": "life"
                      },
                      {
                        "context.coverage.critical_illness": "critical_illness"
                      }
                    ]
                  }
                ]
              }
            ]
          },
          next: "draft_children_page"
        },
        {
          next: "draft_ownership_page"
        }
      ],
      should_compile: role_key === "data_entry"
    },
    {
      id: "draft_children_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Application for life insurance (17-8921)",
      sidebar_section: "Children",
      sidebar_title: "Children to be insured",
      fields: [
        {
          id: "draft-policy-child_list_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/child_list",
          fragment_params: {
            prefix: "policy",
            pipeline: "Policy",
            eim_prefix: "policy",
            has_eim: false,
            required: true,
            draft: true,
            is_client: is_client
          }
        },
        {
          id: "draft-child_policy_owner-person_identity_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/person_identity",
          fragment_params: {
            prefix: "draft-child_policy_owner",
            party: "child_policy_owner",
            pipeline: "Policy",
            eim_prefix: "policy",
            has_eim: false,
            required: true,
            draft: true,
            is_client: is_client
          }
        },
        {
          id: "draft-child_policy_owner-contact_information_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/contact_information",
          fragment_params: {
            prefix: "draft-child_policy_owner",
            party: "child_policy_owner",
            pipeline: "Policy",
            eim_prefix: "policy",
            has_eim: false,
            required: true,
            draft: true,
            is_client: is_client
          }
        }
      ],
      next: "draft_children_details_jump",
      should_compile: role_key === "data_entry"
    },
    {
      id: "draft_children_details_jump",
      type: "jump",
      branches: [
        {
          condition: {
            $or: [
              {
                $and: [
                  {
                    "context.application_form": "17-8921"
                  },
                  {
                    "draft-policy-children_added": "yes"
                  }
                ]
              },
              {
                $and: [
                  {
                    "context.application_form": "17-8921"
                  },
                  {
                    "draft-policy-children_added": "yes"
                  }
                ]
              },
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
                                $and: [
                                  {
                                    "draft-policy-children_added": "yes"
                                  },
                                  {
                                    "draft-policy-children_count": {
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
                                "draft-child_1-a8908_ci": "yes"
                              }
                            ]
                          },
                          {
                            "draft-child_1-a8908_ci_amount": "over_25k"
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
                                    "draft-policy-children_added": "yes"
                                  },
                                  {
                                    "draft-policy-children_count": {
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
                                "draft-child_2-a8908_ci": "yes"
                              }
                            ]
                          },
                          {
                            "draft-child_2-a8908_ci_amount": "over_25k"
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
                                    "draft-policy-children_added": "yes"
                                  },
                                  {
                                    "draft-policy-children_count": {
                                      $in: [
                                        "3",
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                "draft-child_3-a8908_ci": "yes"
                              }
                            ]
                          },
                          {
                            "draft-child_3-a8908_ci_amount": "over_25k"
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
                                    "draft-policy-children_added": "yes"
                                  },
                                  {
                                    "draft-policy-children_count": {
                                      $in: [
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                "draft-child_4-a8908_ci": "yes"
                              }
                            ]
                          },
                          {
                            "draft-child_4-a8908_ci_amount": "over_25k"
                          }
                        ]
                      }
                    ]
                  }
                ]
              },
              {
                $and: [
                  {
                    "context.application_form": "17-8908"
                  },
                  {
                    $or: [
                      {
                        $or: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    $and: [
                                      {
                                        "draft-policy-children_added": "yes"
                                      },
                                      {
                                        "draft-policy-children_count": {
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
                                    "draft-child_1-a8908_ci": "yes"
                                  }
                                ]
                              },
                              {
                                "draft-child_1-a8908_ci_amount": "over_25k"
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
                                        "draft-policy-children_added": "yes"
                                      },
                                      {
                                        "draft-policy-children_count": {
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
                                    "draft-child_2-a8908_ci": "yes"
                                  }
                                ]
                              },
                              {
                                "draft-child_2-a8908_ci_amount": "over_25k"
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
                                        "draft-policy-children_added": "yes"
                                      },
                                      {
                                        "draft-policy-children_count": {
                                          $in: [
                                            "3",
                                            "4"
                                          ]
                                        }
                                      }
                                    ]
                                  },
                                  {
                                    "draft-child_3-a8908_ci": "yes"
                                  }
                                ]
                              },
                              {
                                "draft-child_3-a8908_ci_amount": "over_25k"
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
                                        "draft-policy-children_added": "yes"
                                      },
                                      {
                                        "draft-policy-children_count": {
                                          $in: [
                                            "4"
                                          ]
                                        }
                                      }
                                    ]
                                  },
                                  {
                                    "draft-child_4-a8908_ci": "yes"
                                  }
                                ]
                              },
                              {
                                "draft-child_4-a8908_ci_amount": "over_25k"
                              }
                            ]
                          }
                        ]
                      },
                      {
                        $or: [
                          {
                            $and: [
                              {
                                $and: [
                                  {
                                    "draft-policy-children_added": "yes"
                                  },
                                  {
                                    "draft-policy-children_count": {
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
                                $or: [
                                  {
                                    $and: [
                                      {
                                        "draft-child_1-a8908_ci": "yes"
                                      },
                                      {
                                        "draft-child_1-a8908_ci_amount": "25k_or_less"
                                      }
                                    ]
                                  },
                                  {
                                    $and: [
                                      {
                                        "draft-child_1-a8908_term_rider": "yes"
                                      },
                                      {
                                        $or: [
                                          {
                                            "draft-child_1-a8908_ci": {
                                              $ne: "yes"
                                            }
                                          },
                                          {
                                            "draft-child_1-a8908_ci_amount": {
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
                            $and: [
                              {
                                $and: [
                                  {
                                    "draft-policy-children_added": "yes"
                                  },
                                  {
                                    "draft-policy-children_count": {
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
                                $or: [
                                  {
                                    $and: [
                                      {
                                        "draft-child_2-a8908_ci": "yes"
                                      },
                                      {
                                        "draft-child_2-a8908_ci_amount": "25k_or_less"
                                      }
                                    ]
                                  },
                                  {
                                    $and: [
                                      {
                                        "draft-child_2-a8908_term_rider": "yes"
                                      },
                                      {
                                        $or: [
                                          {
                                            "draft-child_2-a8908_ci": {
                                              $ne: "yes"
                                            }
                                          },
                                          {
                                            "draft-child_2-a8908_ci_amount": {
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
                            $and: [
                              {
                                $and: [
                                  {
                                    "draft-policy-children_added": "yes"
                                  },
                                  {
                                    "draft-policy-children_count": {
                                      $in: [
                                        "3",
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                $or: [
                                  {
                                    $and: [
                                      {
                                        "draft-child_3-a8908_ci": "yes"
                                      },
                                      {
                                        "draft-child_3-a8908_ci_amount": "25k_or_less"
                                      }
                                    ]
                                  },
                                  {
                                    $and: [
                                      {
                                        "draft-child_3-a8908_term_rider": "yes"
                                      },
                                      {
                                        $or: [
                                          {
                                            "draft-child_3-a8908_ci": {
                                              $ne: "yes"
                                            }
                                          },
                                          {
                                            "draft-child_3-a8908_ci_amount": {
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
                            $and: [
                              {
                                $and: [
                                  {
                                    "draft-policy-children_added": "yes"
                                  },
                                  {
                                    "draft-policy-children_count": {
                                      $in: [
                                        "4"
                                      ]
                                    }
                                  }
                                ]
                              },
                              {
                                $or: [
                                  {
                                    $and: [
                                      {
                                        "draft-child_4-a8908_ci": "yes"
                                      },
                                      {
                                        "draft-child_4-a8908_ci_amount": "25k_or_less"
                                      }
                                    ]
                                  },
                                  {
                                    $and: [
                                      {
                                        "draft-child_4-a8908_term_rider": "yes"
                                      },
                                      {
                                        $or: [
                                          {
                                            "draft-child_4-a8908_ci": {
                                              $ne: "yes"
                                            }
                                          },
                                          {
                                            "draft-child_4-a8908_ci_amount": {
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
                    ]
                  }
                ]
              }
            ]
          },
          next: "draft_children_details_page"
        },
        {
          next: "draft_child_1_jump"
        }
      ],
      should_compile: role_key === "data_entry"
    },
    {
      id: "draft_children_details_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Application for life insurance (17-8921)",
      sidebar_section: "Children",
      sidebar_title: "Children’s health",
      fields: [
        {
          id: "draft-policy-children_details_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/children_details",
          fragment_params: {
            prefix: "policy",
            pipeline: "Policy",
            eim_prefix: "policy",
            has_eim: false,
            required: true,
            draft: true,
            is_client: is_client
          }
        }
      ],
      next: "draft_child_1_jump",
      should_compile: role_key === "data_entry"
    },
    {
      id: "draft_child_1_jump",
      type: "jump",
      branches: [
        {
          condition: {
            $and: [
              {
                $and: [
                  {
                    $and: [
                      {
                        "draft-policy-children_added": "yes"
                      },
                      {
                        "draft-policy-children_count": {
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
                    "draft-child_1-a8908_ci": "yes"
                  }
                ]
              },
              {
                "draft-child_1-a8908_ci_amount": "over_25k"
              }
            ]
          },
          next: "draft_child_1_full_page"
        },
        {
          condition: {
            $and: [
              {
                $and: [
                  {
                    "draft-policy-children_added": "yes"
                  },
                  {
                    "draft-policy-children_count": {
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
                $or: [
                  {
                    $and: [
                      {
                        "draft-child_1-a8908_ci": "yes"
                      },
                      {
                        "draft-child_1-a8908_ci_amount": "25k_or_less"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        "draft-child_1-a8908_term_rider": "yes"
                      },
                      {
                        $or: [
                          {
                            "draft-child_1-a8908_ci": {
                              $ne: "yes"
                            }
                          },
                          {
                            "draft-child_1-a8908_ci_amount": {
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
          next: "draft_child_1_short_page"
        },
        {
          next: "draft_child_2_jump"
        }
      ],
      should_compile: role_key === "data_entry"
    },
    {
      id: "draft_child_1_full_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Application for life, critical illness and disability insurance (17-8908)",
      sidebar_section: "Children",
      sidebar_title: "Child 1: section 15",
      fields: [
        {
          id: "draft-child_1-child_health_full_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/child_health_full",
          fragment_params: {
            prefix: "draft-child_1",
            pipeline: "",
            eim_prefix: "child",
            has_eim: false,
            required: true,
            draft: true,
            is_client: is_client
          }
        }
      ],
      next: "draft_child_2_jump",
      should_compile: role_key === "data_entry"
    },
    {
      id: "draft_child_1_short_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Application for life, critical illness and disability insurance (17-8908)",
      sidebar_section: "Children",
      sidebar_title: "Child 1: section 16",
      fields: [
        {
          id: "draft-child_1-child_health_short_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/child_health_short",
          fragment_params: {
            prefix: "draft-child_1",
            pipeline: "",
            eim_prefix: "child",
            has_eim: false,
            required: true,
            draft: true,
            is_client: is_client
          }
        }
      ],
      next: "draft_child_2_jump",
      should_compile: role_key === "data_entry"
    },
    {
      id: "draft_child_2_jump",
      type: "jump",
      branches: [
        {
          condition: {
            $and: [
              {
                $and: [
                  {
                    $and: [
                      {
                        "draft-policy-children_added": "yes"
                      },
                      {
                        "draft-policy-children_count": {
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
                    "draft-child_2-a8908_ci": "yes"
                  }
                ]
              },
              {
                "draft-child_2-a8908_ci_amount": "over_25k"
              }
            ]
          },
          next: "draft_child_2_full_page"
        },
        {
          condition: {
            $and: [
              {
                $and: [
                  {
                    "draft-policy-children_added": "yes"
                  },
                  {
                    "draft-policy-children_count": {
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
                $or: [
                  {
                    $and: [
                      {
                        "draft-child_2-a8908_ci": "yes"
                      },
                      {
                        "draft-child_2-a8908_ci_amount": "25k_or_less"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        "draft-child_2-a8908_term_rider": "yes"
                      },
                      {
                        $or: [
                          {
                            "draft-child_2-a8908_ci": {
                              $ne: "yes"
                            }
                          },
                          {
                            "draft-child_2-a8908_ci_amount": {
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
          next: "draft_child_2_short_page"
        },
        {
          next: "draft_child_3_jump"
        }
      ],
      should_compile: role_key === "data_entry"
    },
    {
      id: "draft_child_2_full_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Application for life, critical illness and disability insurance (17-8908)",
      sidebar_section: "Children",
      sidebar_title: "Child 2: section 15",
      fields: [
        {
          id: "draft-child_2-child_health_full_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/child_health_full",
          fragment_params: {
            prefix: "draft-child_2",
            pipeline: "",
            eim_prefix: "child",
            has_eim: false,
            required: true,
            draft: true,
            is_client: is_client
          }
        }
      ],
      next: "draft_child_3_jump",
      should_compile: role_key === "data_entry"
    },
    {
      id: "draft_child_2_short_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Application for life, critical illness and disability insurance (17-8908)",
      sidebar_section: "Children",
      sidebar_title: "Child 2: section 16",
      fields: [
        {
          id: "draft-child_2-child_health_short_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/child_health_short",
          fragment_params: {
            prefix: "draft-child_2",
            pipeline: "",
            eim_prefix: "child",
            has_eim: false,
            required: true,
            draft: true,
            is_client: is_client
          }
        }
      ],
      next: "draft_child_3_jump",
      should_compile: role_key === "data_entry"
    },
    {
      id: "draft_child_3_jump",
      type: "jump",
      branches: [
        {
          condition: {
            $and: [
              {
                $and: [
                  {
                    $and: [
                      {
                        "draft-policy-children_added": "yes"
                      },
                      {
                        "draft-policy-children_count": {
                          $in: [
                            "3",
                            "4"
                          ]
                        }
                      }
                    ]
                  },
                  {
                    "draft-child_3-a8908_ci": "yes"
                  }
                ]
              },
              {
                "draft-child_3-a8908_ci_amount": "over_25k"
              }
            ]
          },
          next: "draft_child_3_full_page"
        },
        {
          condition: {
            $and: [
              {
                $and: [
                  {
                    "draft-policy-children_added": "yes"
                  },
                  {
                    "draft-policy-children_count": {
                      $in: [
                        "3",
                        "4"
                      ]
                    }
                  }
                ]
              },
              {
                $or: [
                  {
                    $and: [
                      {
                        "draft-child_3-a8908_ci": "yes"
                      },
                      {
                        "draft-child_3-a8908_ci_amount": "25k_or_less"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        "draft-child_3-a8908_term_rider": "yes"
                      },
                      {
                        $or: [
                          {
                            "draft-child_3-a8908_ci": {
                              $ne: "yes"
                            }
                          },
                          {
                            "draft-child_3-a8908_ci_amount": {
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
          next: "draft_child_3_short_page"
        },
        {
          next: "draft_child_4_jump"
        }
      ],
      should_compile: role_key === "data_entry"
    },
    {
      id: "draft_child_3_full_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Application for life, critical illness and disability insurance (17-8908)",
      sidebar_section: "Children",
      sidebar_title: "Child 3: section 15",
      fields: [
        {
          id: "draft-child_3-child_health_full_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/child_health_full",
          fragment_params: {
            prefix: "draft-child_3",
            pipeline: "",
            eim_prefix: "child",
            has_eim: false,
            required: true,
            draft: true,
            is_client: is_client
          }
        }
      ],
      next: "draft_child_4_jump",
      should_compile: role_key === "data_entry"
    },
    {
      id: "draft_child_3_short_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Application for life, critical illness and disability insurance (17-8908)",
      sidebar_section: "Children",
      sidebar_title: "Child 3: section 16",
      fields: [
        {
          id: "draft-child_3-child_health_short_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/child_health_short",
          fragment_params: {
            prefix: "draft-child_3",
            pipeline: "",
            eim_prefix: "child",
            has_eim: false,
            required: true,
            draft: true,
            is_client: is_client
          }
        }
      ],
      next: "draft_child_4_jump",
      should_compile: role_key === "data_entry"
    },
    {
      id: "draft_child_4_jump",
      type: "jump",
      branches: [
        {
          condition: {
            $and: [
              {
                $and: [
                  {
                    $and: [
                      {
                        "draft-policy-children_added": "yes"
                      },
                      {
                        "draft-policy-children_count": {
                          $in: [
                            "4"
                          ]
                        }
                      }
                    ]
                  },
                  {
                    "draft-child_4-a8908_ci": "yes"
                  }
                ]
              },
              {
                "draft-child_4-a8908_ci_amount": "over_25k"
              }
            ]
          },
          next: "draft_child_4_full_page"
        },
        {
          condition: {
            $and: [
              {
                $and: [
                  {
                    "draft-policy-children_added": "yes"
                  },
                  {
                    "draft-policy-children_count": {
                      $in: [
                        "4"
                      ]
                    }
                  }
                ]
              },
              {
                $or: [
                  {
                    $and: [
                      {
                        "draft-child_4-a8908_ci": "yes"
                      },
                      {
                        "draft-child_4-a8908_ci_amount": "25k_or_less"
                      }
                    ]
                  },
                  {
                    $and: [
                      {
                        "draft-child_4-a8908_term_rider": "yes"
                      },
                      {
                        $or: [
                          {
                            "draft-child_4-a8908_ci": {
                              $ne: "yes"
                            }
                          },
                          {
                            "draft-child_4-a8908_ci_amount": {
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
          next: "draft_child_4_short_page"
        },
        {
          next: "draft_ownership_page"
        }
      ],
      should_compile: role_key === "data_entry"
    },
    {
      id: "draft_child_4_full_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Application for life, critical illness and disability insurance (17-8908)",
      sidebar_section: "Children",
      sidebar_title: "Child 4: section 15",
      fields: [
        {
          id: "draft-child_4-child_health_full_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/child_health_full",
          fragment_params: {
            prefix: "draft-child_4",
            pipeline: "",
            eim_prefix: "child",
            has_eim: false,
            required: true,
            draft: true,
            is_client: is_client
          }
        }
      ],
      next: "draft_ownership_page",
      should_compile: role_key === "data_entry"
    },
    {
      id: "draft_child_4_short_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Application for life, critical illness and disability insurance (17-8908)",
      sidebar_section: "Children",
      sidebar_title: "Child 4: section 16",
      fields: [
        {
          id: "draft-child_4-child_health_short_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/child_health_short",
          fragment_params: {
            prefix: "draft-child_4",
            pipeline: "",
            eim_prefix: "child",
            has_eim: false,
            required: true,
            draft: true,
            is_client: is_client
          }
        }
      ],
      next: "draft_ownership_page",
      should_compile: role_key === "data_entry"
    },
    {
      id: "draft_ownership_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Application for life insurance (17-8921)",
      sidebar_section: "Ownership",
      sidebar_title: "Owner",
      fields: [
        {
          id: "draft-policy-ownership_details_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/ownership_details",
          fragment_params: {
            prefix: "policy",
            pipeline: "Policy",
            eim_prefix: "policy",
            has_eim: false,
            required: true,
            draft: true,
            is_client: is_client
          }
        },
        {
          id: "draft-owner-person_identity_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/person_identity",
          fragment_params: {
            prefix: "draft-owner",
            party: "owner",
            pipeline: "Policy",
            eim_prefix: "policy",
            has_eim: false,
            required: true,
            draft: true,
            is_client: is_client
          }
        },
        {
          id: "draft-owner-contact_information_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/contact_information",
          fragment_params: {
            prefix: "draft-owner",
            party: "owner",
            pipeline: "Policy",
            eim_prefix: "policy",
            has_eim: false,
            required: true,
            draft: true,
            is_client: is_client
          }
        },
        {
          id: "draft-owner-tax_residency_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/tax_residency",
          fragment_params: {
            prefix: "draft-owner",
            party: "owner",
            pipeline: "Policy",
            eim_prefix: "policy",
            has_eim: false,
            required: true,
            draft: true,
            is_client: is_client
          }
        },
        {
          id: "draft-owner-financial_profile_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/financial_profile",
          fragment_params: {
            prefix: "draft-owner",
            party: "owner",
            pipeline: "Policy",
            eim_prefix: "policy",
            has_eim: false,
            required: true,
            draft: true,
            is_client: is_client
          }
        },
        {
          id: "draft-joint_owner-person_identity_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/person_identity",
          fragment_params: {
            prefix: "draft-joint_owner",
            party: "joint_owner",
            pipeline: "Policy",
            eim_prefix: "policy",
            has_eim: false,
            required: true,
            draft: true,
            is_client: is_client
          }
        },
        {
          id: "draft-joint_owner-contact_information_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/contact_information",
          fragment_params: {
            prefix: "draft-joint_owner",
            party: "joint_owner",
            pipeline: "Policy",
            eim_prefix: "policy",
            has_eim: false,
            required: true,
            draft: true,
            is_client: is_client
          }
        },
        {
          id: "draft-joint_owner-tax_residency_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/tax_residency",
          fragment_params: {
            prefix: "draft-joint_owner",
            party: "joint_owner",
            pipeline: "Policy",
            eim_prefix: "policy",
            has_eim: false,
            required: true,
            draft: true,
            is_client: is_client
          }
        },
        {
          id: "draft-joint_owner-financial_profile_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/financial_profile",
          fragment_params: {
            prefix: "draft-joint_owner",
            party: "joint_owner",
            pipeline: "Policy",
            eim_prefix: "policy",
            has_eim: false,
            required: true,
            draft: true,
            is_client: is_client
          }
        },
        {
          id: "draft-policy-entity_information_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/entity_information",
          fragment_params: {
            prefix: "policy",
            pipeline: "Policy",
            eim_prefix: "policy",
            has_eim: false,
            required: true,
            draft: true,
            is_client: is_client
          }
        },
        {
          id: "draft-policy-ownership_succession_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/ownership_succession",
          fragment_params: {
            prefix: "policy",
            pipeline: "Policy",
            eim_prefix: "policy",
            has_eim: false,
            required: true,
            draft: true,
            is_client: is_client
          }
        }
      ],
      next: "draft_owner_verification_jump",
      should_compile: role_key === "data_entry"
    },
    {
      id: "draft_owner_verification_jump",
      type: "jump",
      branches: [
        {
          condition: {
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
                $and: [
                  {
                    "context.application_form": "17-8908"
                  },
                  {
                    $or: [
                      {
                        "draft-owner-type": "as_named"
                      },
                      {
                        $and: [
                          {
                            "draft-policy-joint_owner": "yes"
                          },
                          {
                            "draft-joint_owner-type": "as_named"
                          }
                        ]
                      }
                    ]
                  }
                ]
              }
            ]
          },
          next: "draft_owner_verification_page"
        },
        {
          next: "draft_insurance_purpose_page"
        }
      ],
      should_compile: role_key === "data_entry"
    },
    {
      id: "draft_owner_verification_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Application for life insurance (17-8921)",
      sidebar_section: "Ownership",
      sidebar_title: "Owner verification",
      fields: [
        {
          id: "draft-owner-identity_verification_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/identity_verification",
          fragment_params: {
            prefix: "draft-owner",
            party: "owner",
            pipeline: "Policy",
            eim_prefix: "policy",
            has_eim: false,
            required: true,
            draft: true,
            is_client: is_client
          }
        },
        {
          id: "draft-owner-employment_and_income_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/employment_and_income",
          fragment_params: {
            prefix: "draft-owner",
            party: "owner",
            pipeline: "Policy",
            eim_prefix: "policy",
            has_eim: false,
            required: true,
            draft: true,
            is_client: is_client
          }
        },
        {
          id: "draft-joint_owner-identity_verification_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/identity_verification",
          fragment_params: {
            prefix: "draft-joint_owner",
            party: "joint_owner",
            pipeline: "Policy",
            eim_prefix: "policy",
            has_eim: false,
            required: true,
            draft: true,
            is_client: is_client
          }
        },
        {
          id: "draft-joint_owner-employment_and_income_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/employment_and_income",
          fragment_params: {
            prefix: "draft-joint_owner",
            party: "joint_owner",
            pipeline: "Policy",
            eim_prefix: "policy",
            has_eim: false,
            required: true,
            draft: true,
            is_client: is_client
          }
        },
        {
          id: "draft-policy-third_party_determination_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/third_party_determination",
          fragment_params: {
            prefix: "policy",
            pipeline: "Policy",
            eim_prefix: "policy",
            has_eim: false,
            required: true,
            draft: true,
            is_client: is_client
          }
        }
      ],
      next: "draft_insurance_purpose_page",
      should_compile: role_key === "data_entry"
    },
    {
      id: "draft_insurance_purpose_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Application for life insurance (17-8921)",
      sidebar_section: "Ownership",
      sidebar_title: "Purpose of the insurance",
      fields: [
        {
          id: "draft-policy-insurance_purpose_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/insurance_purpose",
          fragment_params: {
            prefix: "policy",
            pipeline: "Policy",
            eim_prefix: "policy",
            has_eim: false,
            required: true,
            draft: true,
            is_client: is_client
          }
        }
      ],
      next: "draft_waiver_jump",
      should_compile: role_key === "data_entry"
    },
    {
      id: "draft_waiver_jump",
      type: "jump",
      branches: [
        {
          condition: {
            "context.policy-plan_type": {
              $ne: "my_par_gift"
            }
          },
          next: "draft_waiver_page"
        },
        {
          next: "draft_beneficiaries_page"
        }
      ],
      should_compile: role_key === "data_entry"
    },
    {
      id: "draft_waiver_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Application for life insurance (17-8921)",
      sidebar_section: "Waiver Benefit",
      fields: [
        {
          id: "draft-policy-waiver_benefit_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/waiver_benefit",
          fragment_params: {
            prefix: "policy",
            pipeline: "Policy",
            eim_prefix: "policy",
            has_eim: false,
            required: true,
            draft: true,
            is_client: is_client
          }
        },
        {
          id: "draft-payor-person_identity_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/person_identity",
          fragment_params: {
            prefix: "draft-payor",
            party: "payor",
            pipeline: "Policy",
            eim_prefix: "policy",
            has_eim: false,
            required: true,
            draft: true,
            is_client: is_client
          }
        },
        {
          id: "draft-payor-contact_information_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/contact_information",
          fragment_params: {
            prefix: "draft-payor",
            party: "payor",
            pipeline: "Policy",
            eim_prefix: "policy",
            has_eim: false,
            required: true,
            draft: true,
            is_client: is_client
          }
        },
        {
          id: "draft-policy-waiver_health_questions_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/waiver_health_questions",
          fragment_params: {
            prefix: "policy",
            pipeline: "Policy",
            eim_prefix: "policy",
            has_eim: false,
            required: true,
            draft: true,
            is_client: is_client
          }
        }
      ],
      next: "draft_beneficiaries_page",
      should_compile: role_key === "data_entry"
    },
    {
      id: "draft_beneficiaries_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Application for life insurance (17-8921)",
      sidebar_section: "Beneficiaries",
      fields: [
        {
          id: "draft-policy-beneficiary_options_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/beneficiary_options",
          fragment_params: {
            prefix: "policy",
            pipeline: "Policy",
            eim_prefix: "policy",
            has_eim: false,
            required: true,
            draft: true,
            is_client: is_client
          }
        },
        {
          id: "draft-policy-beneficiary_list_primary_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/beneficiary_list",
          fragment_params: {
            prefix: "policy",
            pipeline: "Policy",
            eim_prefix: "policy",
            has_eim: false,
            required: true,
            draft: true,
            is_client: is_client,
            key: "primary"
          }
        },
        {
          id: "draft-policy-beneficiary_list_contingent_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/beneficiary_list",
          fragment_params: {
            prefix: "policy",
            pipeline: "Policy",
            eim_prefix: "policy",
            has_eim: false,
            required: true,
            draft: true,
            is_client: is_client,
            key: "contingent"
          }
        },
        {
          id: "draft-policy-beneficiary_list_add_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/beneficiary_list",
          fragment_params: {
            prefix: "policy",
            pipeline: "Policy",
            eim_prefix: "policy",
            has_eim: false,
            required: true,
            draft: true,
            is_client: is_client,
            key: "add"
          }
        },
        {
          id: "draft-policy-beneficiary_list_rider_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/beneficiary_list",
          fragment_params: {
            prefix: "policy",
            pipeline: "Policy",
            eim_prefix: "policy",
            has_eim: false,
            required: true,
            draft: true,
            is_client: is_client,
            key: "rider"
          }
        },
        {
          id: "draft-policy-beneficiary_list_ul_account_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/beneficiary_list",
          fragment_params: {
            prefix: "policy",
            pipeline: "Policy",
            eim_prefix: "policy",
            has_eim: false,
            required: true,
            draft: true,
            is_client: is_client,
            key: "ul_account"
          }
        },
        {
          id: "draft-trustee-person_identity_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/person_identity",
          fragment_params: {
            prefix: "draft-trustee",
            party: "trustee",
            pipeline: "Policy",
            eim_prefix: "policy",
            has_eim: false,
            required: true,
            draft: true,
            is_client: is_client
          }
        }
      ],
      next: "draft_payment_page",
      should_compile: role_key === "data_entry"
    },
    {
      id: "draft_payment_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Application for life insurance (17-8921)",
      sidebar_section: "Payment",
      sidebar_title: "Premium payments",
      fields: [
        {
          id: "draft-policy-payment_details_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/payment_details",
          fragment_params: {
            prefix: "policy",
            pipeline: "Policy",
            eim_prefix: "policy",
            has_eim: false,
            required: true,
            draft: true,
            is_client: is_client
          }
        }
      ],
      next: "draft_bank_account_jump",
      should_compile: role_key === "data_entry"
    },
    {
      id: "draft_bank_account_jump",
      type: "jump",
      branches: [
        {
          condition: {
            "draft-policy-uses_bank_account": "yes"
          },
          next: "draft_bank_account_page"
        },
        {
          next: "draft_replacement_page"
        }
      ],
      should_compile: role_key === "data_entry"
    },
    {
      id: "draft_bank_account_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Application for life insurance (17-8921)",
      sidebar_section: "Payment",
      sidebar_title: "Bank account",
      fields: [
        {
          id: "draft-policy-bank_account_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/bank_account",
          fragment_params: {
            prefix: "policy",
            pipeline: "Policy",
            eim_prefix: "policy",
            has_eim: false,
            required: true,
            draft: true,
            is_client: is_client
          }
        }
      ],
      next: "draft_replacement_page",
      should_compile: role_key === "data_entry"
    },
    {
      id: "draft_replacement_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Application for life insurance (17-8921)",
      sidebar_section: "Payment",
      sidebar_title: "Replacing a policy",
      fields: [
        {
          id: "draft-policy-replacement_details_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/replacement_details",
          fragment_params: {
            prefix: "policy",
            pipeline: "Policy",
            eim_prefix: "policy",
            has_eim: false,
            required: true,
            draft: true,
            is_client: is_client
          }
        }
      ],
      next: "draft_temporary_insurance_jump",
      should_compile: role_key === "data_entry"
    },
    {
      id: "draft_temporary_insurance_jump",
      type: "jump",
      branches: [
        {
          condition: {
            "draft-policy-initial_payment": "yes"
          },
          next: "draft_temporary_insurance_page"
        },
        {
          next: "draft_consents_page"
        }
      ],
      should_compile: role_key === "data_entry"
    },
    {
      id: "draft_temporary_insurance_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Application for life insurance (17-8921)",
      sidebar_section: "Payment",
      sidebar_title: "Temporary insurance",
      fields: [
        {
          id: "draft-policy-temporary_coverage_questions_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/temporary_coverage_questions",
          fragment_params: {
            prefix: "policy",
            pipeline: "Policy",
            eim_prefix: "policy",
            has_eim: false,
            required: true,
            draft: true,
            is_client: is_client
          }
        }
      ],
      next: "draft_consents_page",
      should_compile: role_key === "data_entry"
    },
    {
      id: "draft_consents_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Application for life insurance (17-8921)",
      sidebar_section: "Consents and Signing",
      sidebar_title: "Consents and witness",
      fields: [
        {
          id: "draft-policy-advisor_consent_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/advisor_consent",
          fragment_params: {
            prefix: "policy",
            pipeline: "Policy",
            eim_prefix: "policy",
            has_eim: false,
            required: true,
            draft: true,
            is_client: is_client
          }
        }
      ],
      next: "review_page",
      should_compile: role_key === "data_entry"
    },
    {
      id: "data_entry-review_and_sign_fragment",
      type: "fragment_inclusion",
      fragment_name: "local-fragments/review_and_sign",
      fragment_params: {
        role_key: "data_entry"
      },
      should_compile: role_key === "data_entry"
    }
  ].filter(({ should_compile }) => should_compile || should_compile === undefined);

  removeShouldCompile(pages);
  return pages;
};
