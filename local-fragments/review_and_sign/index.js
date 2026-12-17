/**
 * Each role's review, consent and signature pages (dynamic signatories), by role_key.
 *
 * fragment_params:
 *
 * @param {String} role_key - data_entry, investor_1, investor_2, advisor, owner, joint_owner, parent_or_legal_guardian, waiver_payor, bank_account_holder, joint_bank_account_holder, irrevocable_beneficiary, collateral_assignee, witness
 */
import { removeShouldCompile } from "fragment-utils/removeShouldCompile/index.js";

export default ({ fragment_params }) => {
  const { role_key } = fragment_params;
  const is_client = role_key === "investor_1" || role_key === "investor_2";

  let pages = [
    {
      id: "witness_details_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Witness details",
      sidebar_section: "Witness Review",
      sidebar_title: "Witness details",
      fields: [
        {
          id: "witness-intro",
          type: "form_paragraph",
          value: "You’re signing as the witness to the signatures on this application."
        },
        {
          id: "witness-name",
          type: "name_field",
          title: "Name of witness",
          label: {
            first_name: "First name",
            last_name: "Last name"
          },
          required: true,
          errors: {
            first_name_required: "Required",
            last_name_required: "Required",
            field_required: "Required"
          }
        },
        {
          id: "witness-middle_initial",
          type: "free_text_field",
          label: "Middle initial",
          max_length: 1
        }
      ],
      next: "witness_signature_page",
      should_compile: role_key === "witness"
    },
    {
      id: "witness_signature_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Review and sign",
      sidebar_section: "Witness Review",
      sidebar_title: "Review and sign",
      fullsize: true,
      navigation: false,
      fields: [
        {
          id: "review",
          type: "data_injector",
          value: "Witness"
        },
        {
          id: "witness-sig",
          type: "reviewable_e_signature",
          apply_all: false,
          display_if: {
            review: "Witness"
          },
          date_format: {
            day: "D",
            month: "M",
            year: "YYYY",
            year_2_digits: "YY",
            month_word: "MMMM",
            day_mmm_year: "DD/MMM/YYYY",
            day_month_year: "DD/MM/YYYY",
            month_day_year: "MM/DD/YYYY",
            year_month_day: "YYYY/MM/DD",
            year_month_day_time: "YYYY/MM/DD h:mm",
            date_formatter: "YYYY-MM-DD",
            "month-day-year": "MM-DD-YYYY",
            month_word_day_year: "MMMM/D/YYYY"
          },
          required: true,
          errors: {
            field_required: "Required"
          }
        }
      ],
      should_compile: role_key === "witness"
    },
    {
      id: "collateral_assignee_signature_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Collateral Assignee Review",
      sidebar_section: "Collateral Assignee Review",
      fullsize: true,
      navigation: false,
      fields: [
        {
          id: "review",
          type: "data_injector",
          value: "External Signer"
        },
        {
          id: "collateral_assignee-sig",
          type: "reviewable_e_signature",
          apply_all: false,
          display_if: {
            review: "External Signer"
          },
          date_format: {
            day: "D",
            month: "M",
            year: "YYYY",
            year_2_digits: "YY",
            month_word: "MMMM",
            day_mmm_year: "DD/MMM/YYYY",
            day_month_year: "DD/MM/YYYY",
            month_day_year: "MM/DD/YYYY",
            year_month_day: "YYYY/MM/DD",
            year_month_day_time: "YYYY/MM/DD h:mm",
            date_formatter: "YYYY-MM-DD",
            "month-day-year": "MM-DD-YYYY",
            month_word_day_year: "MMMM/D/YYYY"
          },
          required: true,
          errors: {
            field_required: "Required"
          }
        }
      ],
      should_compile: role_key === "collateral_assignee"
    },
    {
      id: "irrevocable_beneficiary_signature_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Irrevocable Beneficiary Review",
      sidebar_section: "Irrevocable Beneficiary Review",
      fullsize: true,
      navigation: false,
      fields: [
        {
          id: "review",
          type: "data_injector",
          value: "External Signer"
        },
        {
          id: "irrevocable_beneficiary-sig",
          type: "reviewable_e_signature",
          apply_all: false,
          display_if: {
            review: "External Signer"
          },
          date_format: {
            day: "D",
            month: "M",
            year: "YYYY",
            year_2_digits: "YY",
            month_word: "MMMM",
            day_mmm_year: "DD/MMM/YYYY",
            day_month_year: "DD/MM/YYYY",
            month_day_year: "MM/DD/YYYY",
            year_month_day: "YYYY/MM/DD",
            year_month_day_time: "YYYY/MM/DD h:mm",
            date_formatter: "YYYY-MM-DD",
            "month-day-year": "MM-DD-YYYY",
            month_word_day_year: "MMMM/D/YYYY"
          },
          required: true,
          errors: {
            field_required: "Required"
          }
        }
      ],
      should_compile: role_key === "irrevocable_beneficiary"
    },
    {
      id: "joint_bank_holder_signature_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Joint Bank Account Holder Review",
      sidebar_section: "Joint Bank Account Holder Review",
      fullsize: true,
      navigation: false,
      fields: [
        {
          id: "review",
          type: "data_injector",
          value: "External Signer"
        },
        {
          id: "joint_bank_holder-sig",
          type: "reviewable_e_signature",
          apply_all: false,
          display_if: {
            review: "External Signer"
          },
          date_format: {
            day: "D",
            month: "M",
            year: "YYYY",
            year_2_digits: "YY",
            month_word: "MMMM",
            day_mmm_year: "DD/MMM/YYYY",
            day_month_year: "DD/MM/YYYY",
            month_day_year: "MM/DD/YYYY",
            year_month_day: "YYYY/MM/DD",
            year_month_day_time: "YYYY/MM/DD h:mm",
            date_formatter: "YYYY-MM-DD",
            "month-day-year": "MM-DD-YYYY",
            month_word_day_year: "MMMM/D/YYYY"
          },
          required: true,
          errors: {
            field_required: "Required"
          }
        }
      ],
      should_compile: role_key === "joint_bank_account_holder"
    },
    {
      id: "bank_holder_signing_location_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Where you’re signing",
      sidebar_section: "Bank Account Holder Review",
      sidebar_title: "Where you’re signing",
      fields: [
        {
          id: "bank_holder-signing_heading",
          type: "form_paragraph",
          value: "Where are you signing?",
          style: "background: #D5E8F9; padding: 8px; border-radius: 4px; border-left: 3px solid #2D8DE2; margin-bottom: 12px; display: inline-block; font-weight: bold; font-size: 14px;"
        },
        {
          id: "bank_holder-signed_at_city",
          type: "free_text_field",
          label: "Signed at (city or town)",
          required: true,
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "bank_holder-signed_at_province",
          type: "dropdown",
          label: "Province",
          options: [
            {
              value: "Alberta",
              label: "Alberta"
            },
            {
              value: "British Columbia",
              label: "British Columbia"
            },
            {
              value: "Manitoba",
              label: "Manitoba"
            },
            {
              value: "New Brunswick",
              label: "New Brunswick"
            },
            {
              value: "Newfoundland and Labrador",
              label: "Newfoundland and Labrador"
            },
            {
              value: "Northwest Territories",
              label: "Northwest Territories"
            },
            {
              value: "Nova Scotia",
              label: "Nova Scotia"
            },
            {
              value: "Nunavut",
              label: "Nunavut"
            },
            {
              value: "Ontario",
              label: "Ontario"
            },
            {
              value: "Prince Edward Island",
              label: "Prince Edward Island"
            },
            {
              value: "Quebec",
              label: "Quebec"
            },
            {
              value: "Saskatchewan",
              label: "Saskatchewan"
            },
            {
              value: "Yukon",
              label: "Yukon"
            }
          ],
          required: true,
          errors: {
            field_required: "Required"
          }
        }
      ],
      next: "bank_holder_signature_page",
      should_compile: role_key === "bank_account_holder"
    },
    {
      id: "bank_holder_signature_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Review and sign",
      sidebar_section: "Bank Account Holder Review",
      sidebar_title: "Review and sign",
      fullsize: true,
      navigation: false,
      fields: [
        {
          id: "review",
          type: "data_injector",
          value: "External Signer"
        },
        {
          id: "bank_holder-sig",
          type: "reviewable_e_signature",
          apply_all: false,
          display_if: {
            review: "External Signer"
          },
          date_format: {
            day: "D",
            month: "M",
            year: "YYYY",
            year_2_digits: "YY",
            month_word: "MMMM",
            day_mmm_year: "DD/MMM/YYYY",
            day_month_year: "DD/MM/YYYY",
            month_day_year: "MM/DD/YYYY",
            year_month_day: "YYYY/MM/DD",
            year_month_day_time: "YYYY/MM/DD h:mm",
            date_formatter: "YYYY-MM-DD",
            "month-day-year": "MM-DD-YYYY",
            month_word_day_year: "MMMM/D/YYYY"
          },
          required: true,
          errors: {
            field_required: "Required"
          }
        }
      ],
      should_compile: role_key === "bank_account_holder"
    },
    {
      id: "waiver_payor_signature_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Waiver Payor Review",
      sidebar_section: "Waiver Payor Review",
      fullsize: true,
      navigation: false,
      fields: [
        {
          id: "review",
          type: "data_injector",
          value: "Waiver Payor"
        },
        {
          id: "waiver_payor-sig",
          type: "reviewable_e_signature",
          apply_all: false,
          display_if: {
            review: "Waiver Payor"
          },
          date_format: {
            day: "D",
            month: "M",
            year: "YYYY",
            year_2_digits: "YY",
            month_word: "MMMM",
            day_mmm_year: "DD/MMM/YYYY",
            day_month_year: "DD/MM/YYYY",
            month_day_year: "MM/DD/YYYY",
            year_month_day: "YYYY/MM/DD",
            year_month_day_time: "YYYY/MM/DD h:mm",
            date_formatter: "YYYY-MM-DD",
            "month-day-year": "MM-DD-YYYY",
            month_word_day_year: "MMMM/D/YYYY"
          },
          required: true,
          errors: {
            field_required: "Required"
          }
        }
      ],
      should_compile: role_key === "waiver_payor"
    },
    {
      id: "parent_signature_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Parent or Legal Guardian Review",
      sidebar_section: "Parent or Legal Guardian Review",
      fullsize: true,
      navigation: false,
      fields: [
        {
          id: "review",
          type: "data_injector",
          value: "Parent"
        },
        {
          id: "parent-sig",
          type: "reviewable_e_signature",
          apply_all: false,
          display_if: {
            review: "Parent"
          },
          date_format: {
            day: "D",
            month: "M",
            year: "YYYY",
            year_2_digits: "YY",
            month_word: "MMMM",
            day_mmm_year: "DD/MMM/YYYY",
            day_month_year: "DD/MM/YYYY",
            month_day_year: "MM/DD/YYYY",
            year_month_day: "YYYY/MM/DD",
            year_month_day_time: "YYYY/MM/DD h:mm",
            date_formatter: "YYYY-MM-DD",
            "month-day-year": "MM-DD-YYYY",
            month_word_day_year: "MMMM/D/YYYY"
          },
          required: true,
          errors: {
            field_required: "Required"
          }
        }
      ],
      should_compile: role_key === "parent_or_legal_guardian"
    },
    {
      id: "joint_owner_signature_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Joint Owner Review",
      sidebar_section: "Joint Owner Review",
      fullsize: true,
      navigation: false,
      fields: [
        {
          id: "review",
          type: "data_injector",
          value: "Joint Owner"
        },
        {
          id: "joint_owner-sig",
          type: "reviewable_e_signature",
          apply_all: false,
          display_if: {
            review: "Joint Owner"
          },
          date_format: {
            day: "D",
            month: "M",
            year: "YYYY",
            year_2_digits: "YY",
            month_word: "MMMM",
            day_mmm_year: "DD/MMM/YYYY",
            day_month_year: "DD/MM/YYYY",
            month_day_year: "MM/DD/YYYY",
            year_month_day: "YYYY/MM/DD",
            year_month_day_time: "YYYY/MM/DD h:mm",
            date_formatter: "YYYY-MM-DD",
            "month-day-year": "MM-DD-YYYY",
            month_word_day_year: "MMMM/D/YYYY"
          },
          required: true,
          errors: {
            field_required: "Required"
          }
        }
      ],
      should_compile: role_key === "joint_owner"
    },
    {
      id: "owner_signing_location_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Where you’re signing",
      sidebar_section: "Owner Review",
      sidebar_title: "Where you’re signing",
      fields: [
        {
          id: "owner-signing_heading",
          type: "form_paragraph",
          value: "Where are you signing?",
          style: "background: #D5E8F9; padding: 8px; border-radius: 4px; border-left: 3px solid #2D8DE2; margin-bottom: 12px; display: inline-block; font-weight: bold; font-size: 14px;"
        },
        {
          id: "owner-signed_at_city",
          type: "free_text_field",
          label: "Signed at (city or town)",
          required: true,
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "owner-signed_at_province",
          type: "dropdown",
          label: "Province",
          options: [
            {
              value: "Alberta",
              label: "Alberta"
            },
            {
              value: "British Columbia",
              label: "British Columbia"
            },
            {
              value: "Manitoba",
              label: "Manitoba"
            },
            {
              value: "New Brunswick",
              label: "New Brunswick"
            },
            {
              value: "Newfoundland and Labrador",
              label: "Newfoundland and Labrador"
            },
            {
              value: "Northwest Territories",
              label: "Northwest Territories"
            },
            {
              value: "Nova Scotia",
              label: "Nova Scotia"
            },
            {
              value: "Nunavut",
              label: "Nunavut"
            },
            {
              value: "Ontario",
              label: "Ontario"
            },
            {
              value: "Prince Edward Island",
              label: "Prince Edward Island"
            },
            {
              value: "Quebec",
              label: "Quebec"
            },
            {
              value: "Saskatchewan",
              label: "Saskatchewan"
            },
            {
              value: "Yukon",
              label: "Yukon"
            }
          ],
          required: true,
          errors: {
            field_required: "Required"
          }
        }
      ],
      next: "owner_signature_page",
      should_compile: role_key === "owner"
    },
    {
      id: "owner_signature_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Review and sign",
      sidebar_section: "Owner Review",
      sidebar_title: "Review and sign",
      fullsize: true,
      navigation: false,
      fields: [
        {
          id: "review",
          type: "data_injector",
          value: "Owner"
        },
        {
          id: "owner-sig",
          type: "reviewable_e_signature",
          apply_all: false,
          display_if: {
            review: "Owner"
          },
          date_format: {
            day: "D",
            month: "M",
            year: "YYYY",
            year_2_digits: "YY",
            month_word: "MMMM",
            day_mmm_year: "DD/MMM/YYYY",
            day_month_year: "DD/MM/YYYY",
            month_day_year: "MM/DD/YYYY",
            year_month_day: "YYYY/MM/DD",
            year_month_day_time: "YYYY/MM/DD h:mm",
            date_formatter: "YYYY-MM-DD",
            "month-day-year": "MM-DD-YYYY",
            month_word_day_year: "MMMM/D/YYYY"
          },
          required: true,
          errors: {
            field_required: "Required"
          }
        }
      ],
      should_compile: role_key === "owner"
    },
    {
      id: "advisor_signing_location_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Where you’re signing",
      sidebar_section: "Advisor Review",
      sidebar_title: "Where you’re signing",
      fields: [
        {
          id: "advisor-signing_location_heading",
          type: "form_paragraph",
          value: "Where are you signing?",
          style: "background: #D5E8F9; padding: 8px; border-radius: 4px; border-left: 3px solid #2D8DE2; margin-bottom: 12px; display: inline-block; font-weight: bold; font-size: 14px;"
        },
        {
          id: "advisor-signed_at_city",
          type: "free_text_field",
          label: "Signed at (city or town)",
          required: true,
          errors: {
            field_required: "Required"
          },
          max_length: 49
        },
        {
          id: "advisor-signed_at_province",
          type: "dropdown",
          label: "Province",
          options: [
            {
              value: "Alberta",
              label: "Alberta"
            },
            {
              value: "British Columbia",
              label: "British Columbia"
            },
            {
              value: "Manitoba",
              label: "Manitoba"
            },
            {
              value: "New Brunswick",
              label: "New Brunswick"
            },
            {
              value: "Newfoundland and Labrador",
              label: "Newfoundland and Labrador"
            },
            {
              value: "Northwest Territories",
              label: "Northwest Territories"
            },
            {
              value: "Nova Scotia",
              label: "Nova Scotia"
            },
            {
              value: "Nunavut",
              label: "Nunavut"
            },
            {
              value: "Ontario",
              label: "Ontario"
            },
            {
              value: "Prince Edward Island",
              label: "Prince Edward Island"
            },
            {
              value: "Quebec",
              label: "Quebec"
            },
            {
              value: "Saskatchewan",
              label: "Saskatchewan"
            },
            {
              value: "Yukon",
              label: "Yukon"
            }
          ],
          required: true,
          errors: {
            field_required: "Required"
          }
        }
      ],
      next: "advisor_signature_page",
      should_compile: role_key === "advisor"
    },
    {
      id: "advisor_signature_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Review and sign",
      sidebar_section: "Advisor Review",
      sidebar_title: "Review and sign",
      fullsize: true,
      navigation: false,
      fields: [
        {
          id: "review",
          type: "data_injector",
          value: "Internal"
        },
        {
          id: "advisor-signing_heading",
          type: "form_paragraph",
          value: "By signing, you confirm that you’ve asked all the questions in this application and fully recorded the answers, that you know nothing else that would change Canada Life’s decision other than what you’ve told us in this report, and that you’ve given the owner a copy of the booklet What you need to know about your life insurance application (form 17-8942) and gone through the Life insurance terms and conditions."
        },
        {
          id: "advisor-sig",
          type: "reviewable_e_signature",
          apply_all: false,
          display_if: {
            review: "Internal"
          },
          date_format: {
            day: "D",
            month: "M",
            year: "YYYY",
            year_2_digits: "YY",
            month_word: "MMMM",
            day_mmm_year: "DD/MMM/YYYY",
            day_month_year: "DD/MM/YYYY",
            month_day_year: "MM/DD/YYYY",
            year_month_day: "YYYY/MM/DD",
            year_month_day_time: "YYYY/MM/DD h:mm",
            date_formatter: "YYYY-MM-DD",
            "month-day-year": "MM-DD-YYYY",
            month_word_day_year: "MMMM/D/YYYY"
          },
          required: true,
          errors: {
            field_required: "Required"
          }
        }
      ],
      should_compile: role_key === "advisor"
    },
    {
      id: "investor_2_consent_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Consent",
      sidebar_section: "Investor 2 Consents",
      fields: [
        {
          id: "investor_2-consent_heading",
          type: "form_paragraph",
          value: "Consent to disclose additional information to your advisor. By signing, you give consent to share additional information about you and your insurance application with the advisor, and the advisor agrees to use it only to help discuss insurance options and explain underwriting decisions."
        },
        {
          id: "investor_2-advisor_info_consent",
          type: "radio_group",
          title: "Joint insured: indicate whether additional information may be shared with your advisor",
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
          required: true,
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "joint_owner-tax_ifl",
          type: "iframe_loader",
          src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
          height: "0px",
          input_mapping: {
            type: "context.joint_owner-type",
            gate: "context.policy-joint_owner",
            i_tax_resident_canada: "investor_2-tax_resident_canada",
            n_tax_resident_canada: "context.joint_owner-tax_resident_canada",
            i_us_tax_person: "investor_2-us_tax_person",
            n_us_tax_person: "context.joint_owner-us_tax_person",
            i_us_tin: "investor_2-us_tin",
            n_us_tin: "context.joint_owner-us_tin",
            i_other_tax_residence: "investor_2-other_tax_residence",
            n_other_tax_residence: "context.joint_owner-other_tax_residence",
            i_other_tax_jurisdictions: "investor_2-other_tax_jurisdictions",
            n_other_tax_jurisdictions: "context.joint_owner-other_tax_jurisdictions",
            i_other_tin: "investor_2-other_tin",
            n_other_tin: "context.joint_owner-other_tin",
            i_no_tin_reason: "investor_2-no_tin_reason",
            n_no_tin_reason: "context.joint_owner-no_tin_reason",
            i_no_tin_reason_other: "investor_2-no_tin_reason_other",
            n_no_tin_reason_other: "context.joint_owner-no_tin_reason_other"
          },
          meta_data: {
            onRegistered: "inputData = inputData || {}; var t = inputData.type; if (inputData.gate !== 'yes') { return {}; } var keys = [\"tax_resident_canada\", \"us_tax_person\", \"us_tin\", \"other_tax_residence\", \"other_tax_jurisdictions\", \"other_tin\", \"no_tin_reason\", \"no_tin_reason_other\"]; var out = {}; var src = t === 'same_as_joint_insured' ? 'i_' : (t === 'as_named' ? 'n_' : null); if (!src) { return {}; } keys.forEach(function (k) { var v = inputData[src + k]; if (v !== undefined && v !== null && v !== '') { out[k] = v; } }); return out;",
            onUpdated: "inputData = inputData || {}; var t = inputData.type; if (inputData.gate !== 'yes') { return {}; } var keys = [\"tax_resident_canada\", \"us_tax_person\", \"us_tin\", \"other_tax_residence\", \"other_tax_jurisdictions\", \"other_tin\", \"no_tin_reason\", \"no_tin_reason_other\"]; var out = {}; var src = t === 'same_as_joint_insured' ? 'i_' : (t === 'as_named' ? 'n_' : null); if (!src) { return {}; } keys.forEach(function (k) { var v = inputData[src + k]; if (v !== undefined && v !== null && v !== '') { out[k] = v; } }); return out;"
          }
        }
      ],
      next: "investor_2_signing_location_page",
      sidebar_title: "Consent",
      should_compile: role_key === "investor_2"
    },
    {
      id: "investor_2_signing_location_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Where you’re signing",
      sidebar_section: "Investor 2 Review",
      sidebar_title: "Where you’re signing",
      fields: [
        {
          id: "investor_2-signing_heading",
          type: "form_paragraph",
          value: "Where are you signing?",
          style: "background: #D5E8F9; padding: 8px; border-radius: 4px; border-left: 3px solid #2D8DE2; margin-bottom: 12px; display: inline-block; font-weight: bold; font-size: 14px;"
        },
        {
          id: "investor_2-signed_at_city",
          type: "free_text_field",
          label: "Signed at (city or town)",
          required: true,
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "investor_2-signed_at_province",
          type: "dropdown",
          label: "Province",
          options: [
            {
              value: "Alberta",
              label: "Alberta"
            },
            {
              value: "British Columbia",
              label: "British Columbia"
            },
            {
              value: "Manitoba",
              label: "Manitoba"
            },
            {
              value: "New Brunswick",
              label: "New Brunswick"
            },
            {
              value: "Newfoundland and Labrador",
              label: "Newfoundland and Labrador"
            },
            {
              value: "Northwest Territories",
              label: "Northwest Territories"
            },
            {
              value: "Nova Scotia",
              label: "Nova Scotia"
            },
            {
              value: "Nunavut",
              label: "Nunavut"
            },
            {
              value: "Ontario",
              label: "Ontario"
            },
            {
              value: "Prince Edward Island",
              label: "Prince Edward Island"
            },
            {
              value: "Quebec",
              label: "Quebec"
            },
            {
              value: "Saskatchewan",
              label: "Saskatchewan"
            },
            {
              value: "Yukon",
              label: "Yukon"
            }
          ],
          required: true,
          errors: {
            field_required: "Required"
          }
        }
      ],
      next: "investor_2_signature_page",
      should_compile: role_key === "investor_2"
    },
    {
      id: "investor_2_signature_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Review and sign",
      sidebar_section: "Investor 2 Review",
      sidebar_title: "Review and sign",
      fullsize: true,
      navigation: false,
      fields: [
        {
          id: "review",
          type: "data_injector",
          value: "Investor 2"
        },
        {
          id: "investor_2-sig",
          type: "reviewable_e_signature",
          apply_all: false,
          display_if: {
            review: "Investor 2"
          },
          date_format: {
            day: "D",
            month: "M",
            year: "YYYY",
            year_2_digits: "YY",
            month_word: "MMMM",
            day_mmm_year: "DD/MMM/YYYY",
            day_month_year: "DD/MM/YYYY",
            month_day_year: "MM/DD/YYYY",
            year_month_day: "YYYY/MM/DD",
            year_month_day_time: "YYYY/MM/DD h:mm",
            date_formatter: "YYYY-MM-DD",
            "month-day-year": "MM-DD-YYYY",
            month_word_day_year: "MMMM/D/YYYY"
          },
          required: true,
          errors: {
            field_required: "Required"
          }
        }
      ],
      should_compile: role_key === "investor_2"
    },
    {
      id: "investor_1_signing_location_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Where you’re signing",
      sidebar_section: "Investor 1 Review",
      sidebar_title: "Where you’re signing",
      fields: [
        {
          id: "investor_1-signing_heading",
          type: "form_paragraph",
          value: "Where are you signing?",
          style: "background: #D5E8F9; padding: 8px; border-radius: 4px; border-left: 3px solid #2D8DE2; margin-bottom: 12px; display: inline-block; font-weight: bold; font-size: 14px;"
        },
        {
          id: "investor_1-signed_at_city",
          type: "free_text_field",
          label: "Signed at (city or town)",
          required: true,
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "investor_1-signed_at_province",
          type: "dropdown",
          label: "Province",
          options: [
            {
              value: "Alberta",
              label: "Alberta"
            },
            {
              value: "British Columbia",
              label: "British Columbia"
            },
            {
              value: "Manitoba",
              label: "Manitoba"
            },
            {
              value: "New Brunswick",
              label: "New Brunswick"
            },
            {
              value: "Newfoundland and Labrador",
              label: "Newfoundland and Labrador"
            },
            {
              value: "Northwest Territories",
              label: "Northwest Territories"
            },
            {
              value: "Nova Scotia",
              label: "Nova Scotia"
            },
            {
              value: "Nunavut",
              label: "Nunavut"
            },
            {
              value: "Ontario",
              label: "Ontario"
            },
            {
              value: "Prince Edward Island",
              label: "Prince Edward Island"
            },
            {
              value: "Quebec",
              label: "Quebec"
            },
            {
              value: "Saskatchewan",
              label: "Saskatchewan"
            },
            {
              value: "Yukon",
              label: "Yukon"
            }
          ],
          required: true,
          errors: {
            field_required: "Required"
          }
        }
      ],
      next: "investor_1_signature_page",
      should_compile: role_key === "investor_1"
    },
    {
      id: "investor_1_signature_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Review and sign",
      sidebar_section: "Investor 1 Review",
      sidebar_title: "Review and sign",
      fullsize: true,
      navigation: false,
      fields: [
        {
          id: "review",
          type: "data_injector",
          value: "Investor 1"
        },
        {
          id: "investor_1-sig",
          type: "reviewable_e_signature",
          apply_all: false,
          display_if: {
            review: "Investor 1"
          },
          date_format: {
            day: "D",
            month: "M",
            year: "YYYY",
            year_2_digits: "YY",
            month_word: "MMMM",
            day_mmm_year: "DD/MMM/YYYY",
            day_month_year: "DD/MM/YYYY",
            month_day_year: "MM/DD/YYYY",
            year_month_day: "YYYY/MM/DD",
            year_month_day_time: "YYYY/MM/DD h:mm",
            date_formatter: "YYYY-MM-DD",
            "month-day-year": "MM-DD-YYYY",
            month_word_day_year: "MMMM/D/YYYY"
          },
          required: true,
          errors: {
            field_required: "Required"
          }
        }
      ],
      should_compile: role_key === "investor_1"
    },
    {
      id: "review_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Advisor Data Entry Review",
      sidebar_section: "Advisor Data Entry Review",
      fullsize: true,
      navigation: false,
      fields: [
        {
          id: "review",
          type: "data_injector",
          value: "Internal",
          display_if: {
            "context.advisor_or_client_driven": "advisor_led"
          }
        },
        {
          id: "review",
          type: "data_injector",
          value: "Advisor Draft",
          display_if: {
            "context.advisor_or_client_driven": "advisor_first"
          }
        },
        {
          id: "advisor_entry-review_note",
          type: "form_paragraph",
          value: "Review the application. Your confirmation sends it to the client to sign; you sign the application in the final step, with the Advisor’s report.",
          display_if: {
            "context.advisor_or_client_driven": "advisor_led"
          }
        },
        {
          id: "advisor_entry-draft_note",
          type: "form_paragraph",
          value: "Your draft is ready. Confirm to send it to the client: they go through every page, can change any answer, and then sign. You complete the Advisor’s report and sign the application in the final step.",
          display_if: {
            "context.advisor_or_client_driven": "advisor_first"
          }
        },
        {
          id: "advisor_entry-sig",
          type: "reviewable_e_signature",
          apply_all: false,
          display_if: {
            review: {
              $in: [
                "Internal",
                "Advisor Draft"
              ]
            }
          },
          date_format: {
            day: "D",
            month: "M",
            year: "YYYY",
            year_2_digits: "YY",
            month_word: "MMMM",
            day_mmm_year: "DD/MMM/YYYY",
            day_month_year: "DD/MM/YYYY",
            month_day_year: "MM/DD/YYYY",
            year_month_day: "YYYY/MM/DD",
            year_month_day_time: "YYYY/MM/DD h:mm",
            date_formatter: "YYYY-MM-DD",
            "month-day-year": "MM-DD-YYYY",
            month_word_day_year: "MMMM/D/YYYY"
          },
          required: true,
          errors: {
            field_required: "Required"
          }
        }
      ],
      should_compile: role_key === "data_entry"
    }
  ].filter(({ should_compile }) => should_compile || should_compile === undefined);

  removeShouldCompile(pages);
  return pages;
};
