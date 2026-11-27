/**
 * Premium payment, initial payment and source of funds.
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
      id: `${draft ? "draft-" : ""}policy-payment_heading`,
      type: "form_paragraph",
      value: "How you want to pay for the policy",
      style: "background: #D5E8F9; padding: 8px; border-radius: 4px; border-left: 3px solid #2D8DE2; margin-bottom: 12px; display: inline-block; font-weight: bold; font-size: 14px;"
    },
    {
      id: `${draft ? "draft-" : ""}investor_1-save_age`,
      type: "radio_group",
      title: "Do the owners want to save age? If yes, this will mean you’ll have to pay back-dated premiums. (First insured)",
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-investor_1-save_age` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}investor_2-save_age`,
      type: "radio_group",
      title: "Do the owners want to save age? (Joint insured)",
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-investor_2-save_age` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-adjust_face_amount`,
      type: "radio_group",
      title: "Do the owners want to adjust the face amount in order to maintain the premium payment level applied for if any person being insured is eligible for a preferred class or if any ratings are applicable (sometimes referred to as even premium)?",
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
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-adjust_face_amount` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-mpg_donor_name`,
      type: "free_text_field",
      label: "My Par Gift charitable donor name (if applicable)",
      display_if: {
        "context.policy-plan_type": "my_par_gift"
      },
      max_length: 75,
      eim: hasEim("mpg_donor_name", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-mpg_donor_name` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-initial_payment`,
      type: "radio_group",
      title: "Are you making an initial payment with this application?",
      options: [
        {
          value: "yes",
          label: "Yes, indicate below how you’re paying"
        },
        {
          value: "no",
          label: "No, pay on contract delivery (TIA not available)"
        }
      ],
      required: required,
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-initial_payment` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-initial_payment_method`,
      type: "radio_group",
      title: "How are you making the initial payment with this application? Check one:",
      options: [
        {
          value: "cheque",
          label: "Cheque made payable to Canada Life ($)"
        },
        {
          value: "eft_12_5",
          label: "Electronic funds transfer from the bank account provided in this application or, for My Par Gift policies, Electronic Fund Transfer (EFT) One Time Payment Withdrawal Authorization (form 17-8213)"
        },
        {
          value: "eft_other_policy",
          label: "Electronic funds transfer from the bank account you’re using to pay for another Canada Life insurance policy (you must be the owner of that bank account)"
        }
      ],
      required: required,
      display_if: {
        [`${draft ? "draft-" : ""}policy-initial_payment`]: "yes"
      },
      errors: {
        field_required: "Required"
      },
      eim: hasEim("initial_payment_method", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-initial_payment_method` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-initial_cheque_amount`,
      type: "currency_field",
      label: "Cheque amount",
      currency: "CAD",
      required: required,
      display_if: {
        $and: [
          {
            [`${draft ? "draft-" : ""}policy-initial_payment`]: "yes"
          },
          {
            [`${draft ? "draft-" : ""}policy-initial_payment_method`]: "cheque"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-initial_cheque_amount` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-initial_other_policy_number`,
      type: "free_text_field",
      label: "Policy number",
      required: required,
      display_if: {
        $and: [
          {
            [`${draft ? "draft-" : ""}policy-initial_payment`]: "yes"
          },
          {
            [`${draft ? "draft-" : ""}policy-initial_payment_method`]: "eft_other_policy"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 32,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-initial_other_policy_number` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-initial_other_policy_amount`,
      type: "currency_field",
      label: "Amount",
      currency: "CAD",
      required: required,
      display_if: {
        $and: [
          {
            [`${draft ? "draft-" : ""}policy-initial_payment`]: "yes"
          },
          {
            [`${draft ? "draft-" : ""}policy-initial_payment_method`]: "eft_other_policy"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-initial_other_policy_amount` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_initial_eft_amount`,
      type: "currency_field",
      label: "Electronic funds transfer amount",
      currency: "CAD",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${draft ? "draft-" : ""}policy-initial_payment`]: "yes"
          },
          {
            [`${draft ? "draft-" : ""}policy-initial_payment_method`]: "eft_12_5"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-a8908_initial_eft_amount` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_initial_funding`,
      type: "checkbox_group",
      title: "Funding from an existing policy (complete the authorization below)",
      options: [
        {
          value: "dividends",
          label: "Dividends"
        },
        {
          value: "cash_surrender_value",
          label: "Cash surrender value"
        },
        {
          value: "paid_up_additions",
          label: "Paid-up additional coverage"
        }
      ],
      display_if: {
        "context.application_form": "17-8908"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-a8908_initial_funding` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_initial_split`,
      type: "checkbox_group",
      title: "Initial payment by coverage",
      options: [
        {
          value: "life",
          label: "Life insurance"
        },
        {
          value: "critical_illness",
          label: "Critical illness insurance"
        },
        {
          value: "disability",
          label: "Disability insurance"
        }
      ],
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${draft ? "draft-" : ""}policy-initial_payment`]: "yes"
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-a8908_initial_split` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_initial_life_amount`,
      type: "currency_field",
      label: "Life insurance amount",
      currency: "CAD",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${draft ? "draft-" : ""}policy-initial_payment`]: "yes"
          },
          {
            [`${draft ? "draft-" : ""}policy-a8908_initial_split.life`]: "life"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-a8908_initial_life_amount` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_initial_ci_amount`,
      type: "currency_field",
      label: "Critical illness insurance amount",
      currency: "CAD",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${draft ? "draft-" : ""}policy-initial_payment`]: "yes"
          },
          {
            [`${draft ? "draft-" : ""}policy-a8908_initial_split.critical_illness`]: "critical_illness"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-a8908_initial_ci_amount` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_initial_di_amount`,
      type: "currency_field",
      label: "Disability insurance amount",
      currency: "CAD",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${draft ? "draft-" : ""}policy-initial_payment`]: "yes"
          },
          {
            [`${draft ? "draft-" : ""}policy-a8908_initial_split.disability`]: "disability"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-a8908_initial_di_amount` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_initial_split_validator`,
      type: "iframe_loader",
      src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
      height: "0px",
      input_mapping: {
        method: `${draft ? "draft-" : ""}policy-initial_payment_method`,
        cheque: `${draft ? "draft-" : ""}policy-initial_cheque_amount`,
        eft: `${draft ? "draft-" : ""}policy-a8908_initial_eft_amount`,
        life: `${draft ? "draft-" : ""}policy-a8908_initial_life_amount`,
        ci: `${draft ? "draft-" : ""}policy-a8908_initial_ci_amount`,
        di: `${draft ? "draft-" : ""}policy-a8908_initial_di_amount`
      },
      meta_data: {
        onRegistered: "inputData = inputData || {}; function n(v) { if (v && typeof v === 'object') { v = v.raw; } if (v === undefined || v === null || String(v).trim() === '') { return null; } var x = parseFloat(String(v).replace(/[^0-9.\\-]/g, '')); return isNaN(x) ? null : x; } var d = inputData; var parts = [n(d.life), n(d.ci), n(d.di)].filter(function (x) { return x !== null; }); if (parts.length === 0) { return true; } var pay = d.method === 'cheque' ? n(d.cheque) : d.method === 'eft_12_5' ? n(d.eft) : null; if (pay === null) { return true; } var s = parts.reduce(function (a, b) { return a + b; }, 0); return Math.abs(s - pay) < 0.005;",
        onUpdated: "inputData = inputData || {}; function n(v) { if (v && typeof v === 'object') { v = v.raw; } if (v === undefined || v === null || String(v).trim() === '') { return null; } var x = parseFloat(String(v).replace(/[^0-9.\\-]/g, '')); return isNaN(x) ? null : x; } var d = inputData; var parts = [n(d.life), n(d.ci), n(d.di)].filter(function (x) { return x !== null; }); if (parts.length === 0) { return true; } var pay = d.method === 'cheque' ? n(d.cheque) : d.method === 'eft_12_5' ? n(d.eft) : null; if (pay === null) { return true; } var s = parts.reduce(function (a, b) { return a + b; }, 0); return Math.abs(s - pay) < 0.005;"
      },
      required: required,
      errors: {
        field_required: "The amounts applied to each coverage must total the initial payment."
      },
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${draft ? "draft-" : ""}policy-initial_payment`]: "yes"
          }
        ]
      }
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_transfer_which_policy`,
      type: "free_text_field",
      label: "If two policies are listed, indicate for which one, if not for both",
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            [`${draft ? "draft-" : ""}policy-replacing`]: "yes"
          }
        ]
      },
      max_length: 47,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-a8908_transfer_which_policy` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-premium_frequency`,
      type: "radio_group",
      title: "How do you want to pay the ongoing premiums? Check one:",
      options: [
        {
          value: "annually",
          label: "Annually (Canada Life will bill the owners)"
        },
        {
          value: "monthly",
          label: "Monthly:"
        }
      ],
      required: required,
      errors: {
        field_required: "Required"
      },
      display_if: {
        "context.policy-plan_type": {
          $ne: "my_par_gift"
        }
      },
      eim: hasEim("premium_frequency", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-premium_frequency` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-monthly_pad_source`,
      type: "radio_group",
      title: "Monthly:",
      options: [
        {
          value: "pad_12_5",
          label: "Pre-authorized debit plan from the bank account provided in this application"
        },
        {
          value: "pad_other_policy",
          label: "Pre-authorized debits from the bank account you’re using to pay for another Canada Life insurance policy (you must be the owner of that bank account)"
        }
      ],
      required: required,
      display_if: {
        $and: [
          {
            "context.policy-plan_type": {
              $ne: "my_par_gift"
            }
          },
          {
            [`${draft ? "draft-" : ""}policy-premium_frequency`]: "monthly"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      eim: hasEim("monthly_pad_source", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-monthly_pad_source` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-pad_other_policy_number`,
      type: "free_text_field",
      label: "Policy number",
      required: required,
      display_if: {
        $and: [
          {
            [`${draft ? "draft-" : ""}policy-premium_frequency`]: "monthly"
          },
          {
            [`${draft ? "draft-" : ""}policy-monthly_pad_source`]: "pad_other_policy"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 32,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-pad_other_policy_number` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-uses_bank_account`,
      type: "data_injector",
      value: "yes",
      display_if: {
        $or: [
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-premium_frequency`]: "monthly"
              },
              {
                [`${draft ? "draft-" : ""}policy-monthly_pad_source`]: "pad_12_5"
              }
            ]
          },
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-initial_payment`]: "yes"
              },
              {
                [`${draft ? "draft-" : ""}policy-initial_payment_method`]: "eft_12_5"
              }
            ]
          }
        ]
      }
    },
    {
      id: `${draft ? "draft-" : ""}policy-mpg_payment_method`,
      type: "radio_group",
      title: "How do you want to pay the single premium payment? Check one:",
      options: [
        {
          value: "cheque",
          label: "Cheque made payable to Canada Life"
        },
        {
          value: "eft",
          label: "Electronic funds transfer, only complete the Electronic Fund Transfer (EFT) One Time Payment Withdrawal Authorization (form 17-8213) and submit it to Canada Life at the time you want to make the payment"
        }
      ],
      required: required,
      display_if: {
        "context.policy-plan_type": "my_par_gift"
      },
      errors: {
        field_required: "Required"
      },
      eim: hasEim("mpg_payment_method", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-mpg_payment_method` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-source_of_funds`,
      type: "checkbox_group",
      title: "Indicate the source of funds for this policy",
      options: [
        {
          value: "borrowed",
          label: "Borrowed funds:"
        },
        {
          value: "gifted",
          label: "Gifted funds:"
        },
        {
          value: "inherited",
          label: "Inherited funds"
        },
        {
          value: "salary",
          label: "Salary or income earned"
        },
        {
          value: "sale",
          label: "Sale of physical property or business"
        },
        {
          value: "other",
          label: "Other (specify):"
        }
      ],
      required: required,
      display_if: {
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
            "context.application_form": "17-8908"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      eim: hasEim("source_of_funds", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-source_of_funds` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-lender_type`,
      type: "radio_group",
      title: "Is the lender a person or an organization?",
      options: [
        {
          value: "person",
          label: "A person"
        },
        {
          value: "organization",
          label: "An organization"
        }
      ],
      required: required,
      display_if: {
        $and: [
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
                "context.application_form": "17-8908"
              }
            ]
          },
          {
            [`${draft ? "draft-" : ""}policy-source_of_funds.borrowed`]: "borrowed"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-lender_type` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-lender_name`,
      type: "name_field",
      title: "Name of lender",
      label: {
        first_name: "First name",
        last_name: "Last name"
      },
      required: required,
      display_if: {
        $and: [
          {
            $and: [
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
                    "context.application_form": "17-8908"
                  }
                ]
              },
              {
                [`${draft ? "draft-" : ""}policy-source_of_funds.borrowed`]: "borrowed"
              }
            ]
          },
          {
            [`${draft ? "draft-" : ""}policy-lender_type`]: "person"
          }
        ]
      },
      errors: {
        first_name_required: "Required",
        last_name_required: "Required",
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-lender_name` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-lender_organization`,
      type: "free_text_field",
      label: "Name of lender",
      required: required,
      display_if: {
        $and: [
          {
            $and: [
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
                    "context.application_form": "17-8908"
                  }
                ]
              },
              {
                [`${draft ? "draft-" : ""}policy-source_of_funds.borrowed`]: "borrowed"
              }
            ]
          },
          {
            [`${draft ? "draft-" : ""}policy-lender_type`]: "organization"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 40,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-lender_organization` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-lender_relationship`,
      type: "free_text_field",
      label: "Relationship to applicant",
      required: required,
      display_if: {
        $and: [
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
                "context.application_form": "17-8908"
              }
            ]
          },
          {
            [`${draft ? "draft-" : ""}policy-source_of_funds.borrowed`]: "borrowed"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 32,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-lender_relationship` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-giver_type`,
      type: "radio_group",
      title: "Is the giver a person or an organization?",
      options: [
        {
          value: "person",
          label: "A person"
        },
        {
          value: "organization",
          label: "An organization"
        }
      ],
      required: required,
      display_if: {
        $and: [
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
                "context.application_form": "17-8908"
              }
            ]
          },
          {
            [`${draft ? "draft-" : ""}policy-source_of_funds.gifted`]: "gifted"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-giver_type` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-giver_name`,
      type: "name_field",
      title: "Name of giver",
      label: {
        first_name: "First name",
        last_name: "Last name"
      },
      required: required,
      display_if: {
        $and: [
          {
            $and: [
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
                    "context.application_form": "17-8908"
                  }
                ]
              },
              {
                [`${draft ? "draft-" : ""}policy-source_of_funds.gifted`]: "gifted"
              }
            ]
          },
          {
            [`${draft ? "draft-" : ""}policy-giver_type`]: "person"
          }
        ]
      },
      errors: {
        first_name_required: "Required",
        last_name_required: "Required",
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-giver_name` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-giver_organization`,
      type: "free_text_field",
      label: "Name of giver",
      required: required,
      display_if: {
        $and: [
          {
            $and: [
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
                    "context.application_form": "17-8908"
                  }
                ]
              },
              {
                [`${draft ? "draft-" : ""}policy-source_of_funds.gifted`]: "gifted"
              }
            ]
          },
          {
            [`${draft ? "draft-" : ""}policy-giver_type`]: "organization"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 40,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-giver_organization` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-giver_relationship`,
      type: "free_text_field",
      label: "Relationship to applicant",
      required: required,
      display_if: {
        $and: [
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
                "context.application_form": "17-8908"
              }
            ]
          },
          {
            [`${draft ? "draft-" : ""}policy-source_of_funds.gifted`]: "gifted"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 32,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-giver_relationship` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-source_of_funds_other`,
      type: "free_text_field",
      label: "Other source (specify)",
      required: required,
      display_if: {
        $and: [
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
                "context.application_form": "17-8908"
              }
            ]
          },
          {
            [`${draft ? "draft-" : ""}policy-source_of_funds.other`]: "other"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 75,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-source_of_funds_other` }] : undefined,
      editable: is_client ? true : undefined
    }
  ].filter(({ should_compile }) => should_compile || should_compile === undefined);

  removeShouldCompile(fields);
  return applyDisplayIf(fields, display_if);
};
