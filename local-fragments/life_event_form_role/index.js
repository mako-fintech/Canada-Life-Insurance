/**
 * The Life Event data entry pages (Advisor Data Entry, or Investor 1 when client-led) and Investor 1's signature.
 * Every role ends on a signature page. The Core application is only filled when the beneficiaries change.
 * Built from the Life Event fragment and the onboarding's shared fragments. The beneficiaries page copies the
 * policy's rider answers (accidental death rider, children and child term riders) from the launch form, under the
 * ids the shared beneficiary lists read, so the rider beneficiary lists show for policies that have them.
 *
 * fragment_params:
 *
 * @param {String} role_key - data_entry or investor_1
 */
import { removeShouldCompile } from "fragment-utils/removeShouldCompile/index.js";

export default ({ fragment_params }) => {
  const { role_key } = fragment_params;
  const is_client = role_key === "investor_1";

  let pages = [
    {
      id: "investor_1_entry_jump",
      type: "jump",
      branches: [
        {
          condition: {
            "context.advisor_or_client_driven": "client_led"
          },
          next: "life_event_jump"
        },
        {
          next: "investor_1_signing_location_page"
        }
      ],
      should_compile: role_key === "investor_1"
    },
    {
      id: "life_event_jump",
      type: "jump",
      branches: [
        {
          condition: {
            $or: [
              {
                "context.life_event.marriage": "marriage"
              },
              {
                "context.life_event.separation_divorce": "separation_divorce"
              },
              {
                "context.life_event.spouse_death": "spouse_death"
              },
              {
                "context.life_event.name_change": "name_change"
              },
              {
                "context.life_event.birth_adoption": "birth_adoption"
              },
              {
                "context.life_event.move": "move"
              },
              {
                "context.life_event.leaving_canada": "leaving_canada"
              },
              {
                "context.life_event.employment_change": "employment_change"
              },
              {
                "context.life_event.beneficiary_death": "beneficiary_death"
              }
            ]
          },
          next: "life_event_page"
        },
        {
          next: "policy_page"
        }
      ]
    },
    {
      id: "life_event_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Life event update for {context.investor_1-record_name.first_name} {context.investor_1-record_name.last_name}",
      sidebar_section: "Life Event",
      sidebar_title: "Life event details",
      fields: [
        {
          id: "life_event-details_event_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/life_event_details",
          fragment_params: {
            pipeline: "Investor 1",
            eim_prefix: "investor",
            has_eim: true,
            required: true,
            key: "event"
          }
        }
      ],
      next: "policy_page"
    },
    {
      id: "policy_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Policy review",
      sidebar_section: "Policy",
      sidebar_title: "Policy review",
      fields: [
        {
          id: "life_event-details_policy_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/life_event_details",
          fragment_params: {
            pipeline: "Investor 1",
            eim_prefix: "investor",
            has_eim: true,
            required: true,
            key: "policy"
          }
        }
      ],
      next: "contact_jump"
    },
    {
      id: "contact_jump",
      type: "jump",
      branches: [
        {
          condition: {
            $or: [
              {
                "context.life_event.contact_change": "contact_change"
              },
              {
                "context.life_event.move": "move"
              },
              {
                "context.life_event.leaving_canada": "leaving_canada"
              },
              {
                "context.life_event.beneficiary_death": "beneficiary_death"
              },
              {
                "context.life_event.beneficiary_change": "beneficiary_change"
              }
            ]
          },
          next: "contact_page"
        },
        {
          next: "tax_jump"
        }
      ]
    },
    {
      id: "contact_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Contact information",
      sidebar_section: "Client details",
      sidebar_title: "Contact information",
      fields: [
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
      next: "tax_jump"
    },
    {
      id: "tax_jump",
      type: "jump",
      branches: [
        {
          condition: {
            $or: [
              {
                "context.life_event.leaving_canada": "leaving_canada"
              },
              {
                "context.life_event.beneficiary_death": "beneficiary_death"
              },
              {
                "context.life_event.beneficiary_change": "beneficiary_change"
              }
            ]
          },
          next: "tax_page"
        },
        {
          next: "employment_jump"
        }
      ]
    },
    {
      id: "tax_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Tax residency",
      sidebar_section: "Client details",
      sidebar_title: "Tax residency",
      fields: [
        {
          id: "policy-owner_kind",
          type: "data_injector",
          value: "person"
        },
        {
          id: "owner-type",
          type: "data_injector",
          value: "as_named"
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
            is_client: false
          }
        }
      ],
      next: "employment_jump"
    },
    {
      id: "employment_jump",
      type: "jump",
      branches: [
        {
          condition: {
            $or: [
              {
                "context.life_event.employment_change": "employment_change"
              },
              {
                "context.life_event.beneficiary_death": "beneficiary_death"
              },
              {
                "context.life_event.beneficiary_change": "beneficiary_change"
              }
            ]
          },
          next: "employment_page"
        },
        {
          next: "beneficiaries_jump"
        }
      ]
    },
    {
      id: "employment_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Employment",
      sidebar_section: "Client details",
      sidebar_title: "Employment",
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
            is_client: false,
            is_joint_insured: false
          }
        }
      ],
      next: "beneficiaries_jump"
    },
    {
      id: "beneficiaries_jump",
      type: "jump",
      branches: [
        {
          condition: {
            $or: [
              {
                "context.life_event.beneficiary_death": "beneficiary_death"
              },
              {
                "context.life_event.beneficiary_change": "beneficiary_change"
              }
            ]
          },
          next: "beneficiaries_page"
        },
        {
          next: role_key === "data_entry" ? "life_event_review_page" : "investor_1_signing_location_page"
        }
      ]
    },
    {
      id: "beneficiaries_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Beneficiaries",
      sidebar_section: "Beneficiaries",
      sidebar_title: "Beneficiaries",
      fields: [
        {
          id: "policy-a8908_add_rider",
          type: "iframe_loader",
          src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
          height: "0px",
          input_mapping: {
            value: "context.policy-a8908_add_rider_sync"
          },
          meta_data: {
            onRegistered: "inputData = inputData || {}; return inputData.value ? String(inputData.value) : '';",
            onUpdated: "inputData = inputData || {}; return inputData.value ? String(inputData.value) : '';"
          }
        },
        {
          id: "policy-children_added",
          type: "iframe_loader",
          src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
          height: "0px",
          input_mapping: {
            value: "context.policy-children_added_sync"
          },
          meta_data: {
            onRegistered: "inputData = inputData || {}; return inputData.value ? String(inputData.value) : '';",
            onUpdated: "inputData = inputData || {}; return inputData.value ? String(inputData.value) : '';"
          }
        },
        {
          id: "policy-children_count",
          type: "iframe_loader",
          src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
          height: "0px",
          input_mapping: {
            value: "context.policy-children_count_sync"
          },
          meta_data: {
            onRegistered: "inputData = inputData || {}; return inputData.value ? String(inputData.value) : '';",
            onUpdated: "inputData = inputData || {}; return inputData.value ? String(inputData.value) : '';"
          }
        },
        {
          id: "child_1-a8908_term_rider",
          type: "iframe_loader",
          src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
          height: "0px",
          input_mapping: {
            value: "context.child_1-a8908_term_rider_sync"
          },
          meta_data: {
            onRegistered: "inputData = inputData || {}; return inputData.value ? String(inputData.value) : '';",
            onUpdated: "inputData = inputData || {}; return inputData.value ? String(inputData.value) : '';"
          }
        },
        {
          id: "child_2-a8908_term_rider",
          type: "iframe_loader",
          src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
          height: "0px",
          input_mapping: {
            value: "context.child_2-a8908_term_rider_sync"
          },
          meta_data: {
            onRegistered: "inputData = inputData || {}; return inputData.value ? String(inputData.value) : '';",
            onUpdated: "inputData = inputData || {}; return inputData.value ? String(inputData.value) : '';"
          }
        },
        {
          id: "child_3-a8908_term_rider",
          type: "iframe_loader",
          src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
          height: "0px",
          input_mapping: {
            value: "context.child_3-a8908_term_rider_sync"
          },
          meta_data: {
            onRegistered: "inputData = inputData || {}; return inputData.value ? String(inputData.value) : '';",
            onUpdated: "inputData = inputData || {}; return inputData.value ? String(inputData.value) : '';"
          }
        },
        {
          id: "child_4-a8908_term_rider",
          type: "iframe_loader",
          src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
          height: "0px",
          input_mapping: {
            value: "context.child_4-a8908_term_rider_sync"
          },
          meta_data: {
            onRegistered: "inputData = inputData || {}; return inputData.value ? String(inputData.value) : '';",
            onUpdated: "inputData = inputData || {}; return inputData.value ? String(inputData.value) : '';"
          }
        },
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
      next: "consents_page"
    },
    {
      id: "consents_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Consents and witness",
      sidebar_section: "Beneficiaries",
      sidebar_title: "Consents and witness",
      fields: [
        {
          id: "investor_1-pdf_marital_status",
          type: "iframe_loader",
          src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
          height: "0px",
          input_mapping: {
            new_status: "investor_1-new_marital_status",
            on_file: "context.investor_1-marital_status"
          },
          meta_data: {
            onRegistered: "inputData = inputData || {}; return inputData.new_status || inputData.on_file || null;",
            onUpdated: "inputData = inputData || {}; return inputData.new_status || inputData.on_file || null;"
          }
        },
        {
          id: "life_event-saved_answers_note",
          type: "form_note",
          value: "Answers saved when the policy was applied for are used for this update. Only questions without a saved answer are shown."
        },
        {
          id: "policy-consent_heading",
          type: "form_paragraph",
          display_if: {
            "context.investor_1-advisor_info_consent_saved": {
              $truthy: false
            }
          },
          value: "Consent to disclose additional information to your advisor. By signing, the insureds give consent to share additional information about them and their insurance application with the advisor, and the advisor agrees to use it only to help discuss insurance options and explain underwriting decisions."
        },
        {
          id: "investor_1-advisor_info_consent_entry",
          type: "radio_group",
          title: "First insured: indicate whether additional information may be shared with your advisor",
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
          },
          display_if: {
            "context.investor_1-advisor_info_consent_saved": {
              $truthy: false
            }
          },
          eim: {
            pipeline_association_label: "Policy",
            field_key: "policy-investor_1_advisor_info_consent"
          }
        },
        {
          id: "investor_1-advisor_info_consent",
          type: "iframe_loader",
          src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
          height: "0px",
          input_mapping: {
            saved: "context.investor_1-advisor_info_consent_saved",
            entry: "investor_1-advisor_info_consent_entry"
          },
          meta_data: {
            onRegistered: "inputData = inputData || {}; var s = inputData.saved; var has = s && (typeof s !== 'object' || Object.keys(s).some(function (k) { return !!s[k]; })); return has ? s : (inputData.entry || null);",
            onUpdated: "inputData = inputData || {}; var s = inputData.saved; var has = s && (typeof s !== 'object' || Object.keys(s).some(function (k) { return !!s[k]; })); return has ? s : (inputData.entry || null);"
          }
        },
        {
          id: "investor_2-advisor_info_consent_entry",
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
          },
          display_if: {
            $and: [
              {
                "context.second_insured": "yes"
              },
              {
                "context.advisor_or_client_driven": "advisor_led"
              },
              {
                "context.investor_2-advisor_info_consent_saved": {
                  $truthy: false
                }
              }
            ]
          },
          eim: {
            pipeline_association_label: "Policy",
            field_key: "policy-investor_2_advisor_info_consent"
          }
        },
        {
          id: "investor_2-advisor_info_consent",
          type: "iframe_loader",
          src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
          height: "0px",
          input_mapping: {
            saved: "context.investor_2-advisor_info_consent_saved",
            entry: "investor_2-advisor_info_consent_entry"
          },
          meta_data: {
            onRegistered: "inputData = inputData || {}; var s = inputData.saved; var has = s && (typeof s !== 'object' || Object.keys(s).some(function (k) { return !!s[k]; })); return has ? s : (inputData.entry || null);",
            onUpdated: "inputData = inputData || {}; var s = inputData.saved; var has = s && (typeof s !== 'object' || Object.keys(s).some(function (k) { return !!s[k]; })); return has ? s : (inputData.entry || null);"
          }
        },
        {
          id: "policy-minor_child_advisor_info_consent_entry",
          type: "radio_group",
          title: "Minor child insured: indicate whether additional information may be shared with the advisor (the parent or legal guardian signing for the child chooses)",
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
          },
          display_if: {
            $and: [
              {
                "policy-children_added": "yes"
              },
              {
                "context.policy-minor_child_advisor_info_consent_saved": {
                  $truthy: false
                }
              }
            ]
          },
          eim: {
            pipeline_association_label: "Policy",
            field_key: "policy-minor_child_advisor_info_consent"
          }
        },
        {
          id: "policy-minor_child_advisor_info_consent",
          type: "iframe_loader",
          src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
          height: "0px",
          input_mapping: {
            saved: "context.policy-minor_child_advisor_info_consent_saved",
            entry: "policy-minor_child_advisor_info_consent_entry"
          },
          meta_data: {
            onRegistered: "inputData = inputData || {}; var s = inputData.saved; var has = s && (typeof s !== 'object' || Object.keys(s).some(function (k) { return !!s[k]; })); return has ? s : (inputData.entry || null);",
            onUpdated: "inputData = inputData || {}; var s = inputData.saved; var has = s && (typeof s !== 'object' || Object.keys(s).some(function (k) { return !!s[k]; })); return has ? s : (inputData.entry || null);"
          }
        },
        {
          id: "investor_1-translator_entry",
          type: "radio_group",
          title: "Who translated the application into the language the client reads, speaks and understands?",
          options: [
            {
              value: "advisor",
              label: "The advisor"
            },
            {
              value: "other_person",
              label: "The following person:"
            }
          ],
          required: true,
          errors: {
            field_required: "Required"
          },
          display_if: {
            $and: [
              {
                "context.investor_1-understands_english": "no"
              },
              {
                "context.investor_1-translator_saved": {
                  $truthy: false
                }
              }
            ]
          },
          eim: {
            pipeline_association_label: "Policy",
            field_key: "policy-investor_1_translator"
          }
        },
        {
          id: "investor_1-translator",
          type: "iframe_loader",
          src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
          height: "0px",
          input_mapping: {
            saved: "context.investor_1-translator_saved",
            entry: "investor_1-translator_entry"
          },
          meta_data: {
            onRegistered: "inputData = inputData || {}; var s = inputData.saved; var has = s && (typeof s !== 'object' || Object.keys(s).some(function (k) { return !!s[k]; })); return has ? s : (inputData.entry || null);",
            onUpdated: "inputData = inputData || {}; var s = inputData.saved; var has = s && (typeof s !== 'object' || Object.keys(s).some(function (k) { return !!s[k]; })); return has ? s : (inputData.entry || null);"
          }
        },
        {
          id: "investor_1-translator_name_entry",
          type: "name_field",
          title: "Translator’s name",
          label: {
            first_name: "First name",
            last_name: "Last name"
          },
          required: true,
          errors: {
            first_name_required: "Required",
            last_name_required: "Required",
            field_required: "Required"
          },
          display_if: {
            $and: [
              {
                "context.investor_1-understands_english": "no"
              },
              {
                "investor_1-translator": "other_person"
              },
              {
                "context.investor_1-translator_name_saved_has": {
                  $truthy: false
                }
              }
            ]
          },
          eim: {
            pipeline_association_label: "Policy",
            field_key: "policy-investor_1_translator_name"
          }
        },
        {
          id: "investor_1-translator_name",
          type: "iframe_loader",
          src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
          height: "0px",
          input_mapping: {
            saved: "context.investor_1-translator_name_saved",
            entry: "investor_1-translator_name_entry"
          },
          meta_data: {
            onRegistered: "inputData = inputData || {}; var s = inputData.saved; var has = s && (typeof s !== 'object' || Object.keys(s).some(function (k) { return !!s[k]; })); return has ? s : (inputData.entry || null);",
            onUpdated: "inputData = inputData || {}; var s = inputData.saved; var has = s && (typeof s !== 'object' || Object.keys(s).some(function (k) { return !!s[k]; })); return has ? s : (inputData.entry || null);"
          }
        },
        {
          id: "investor_1-translator_relationship_entry",
          type: "free_text_field",
          label: "Translator’s relationship to the client",
          required: true,
          errors: {
            field_required: "Required"
          },
          max_length: 53,
          display_if: {
            $and: [
              {
                "context.investor_1-understands_english": "no"
              },
              {
                "investor_1-translator": "other_person"
              },
              {
                "context.investor_1-translator_relationship_saved": {
                  $truthy: false
                }
              }
            ]
          },
          eim: {
            pipeline_association_label: "Policy",
            field_key: "policy-investor_1_translator_relationship"
          }
        },
        {
          id: "investor_1-translator_relationship",
          type: "iframe_loader",
          src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
          height: "0px",
          input_mapping: {
            saved: "context.investor_1-translator_relationship_saved",
            entry: "investor_1-translator_relationship_entry"
          },
          meta_data: {
            onRegistered: "inputData = inputData || {}; var s = inputData.saved; var has = s && (typeof s !== 'object' || Object.keys(s).some(function (k) { return !!s[k]; })); return has ? s : (inputData.entry || null);",
            onUpdated: "inputData = inputData || {}; var s = inputData.saved; var has = s && (typeof s !== 'object' || Object.keys(s).some(function (k) { return !!s[k]; })); return has ? s : (inputData.entry || null);"
          }
        },
        {
          id: "policy-a8908_notify_address_option_entry",
          type: "radio_group",
          title: "Address for future notifications",
          options: [
            {
              value: "first_insured",
              label: "Same as first insured’s home address"
            },
            {
              value: "first_owner",
              label: "Same as first owner’s address"
            },
            {
              value: "other",
              label: "Another address"
            }
          ],
          required: true,
          errors: {
            field_required: "Required"
          },
          display_if: {
            $and: [
              {
                "context.application_form": "17-8908"
              },
              {
                "context.policy-a8908_notify_address_option_saved": {
                  $truthy: false
                }
              }
            ]
          },
          eim: {
            pipeline_association_label: "Policy",
            field_key: "policy-a8908_notify_address_option"
          }
        },
        {
          id: "policy-a8908_notify_address_option",
          type: "iframe_loader",
          src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
          height: "0px",
          input_mapping: {
            saved: "context.policy-a8908_notify_address_option_saved",
            entry: "policy-a8908_notify_address_option_entry"
          },
          meta_data: {
            onRegistered: "inputData = inputData || {}; var s = inputData.saved; var has = s && (typeof s !== 'object' || Object.keys(s).some(function (k) { return !!s[k]; })); return has ? s : (inputData.entry || null);",
            onUpdated: "inputData = inputData || {}; var s = inputData.saved; var has = s && (typeof s !== 'object' || Object.keys(s).some(function (k) { return !!s[k]; })); return has ? s : (inputData.entry || null);"
          }
        },
        {
          id: "policy-a8908_notify_address_entry",
          type: "address_field",
          title: "Address for future notifications",
          required: true,
          errors: {
            field_required: "Required"
          },
          display_if: {
            $and: [
              {
                "context.application_form": "17-8908"
              },
              {
                "policy-a8908_notify_address_option": "other"
              },
              {
                "context.policy-a8908_notify_address_saved_has": {
                  $truthy: false
                }
              }
            ]
          },
          eim: {
            pipeline_association_label: "Policy",
            field_key: "policy-a8908_notify_address"
          }
        },
        {
          id: "policy-a8908_notify_address",
          type: "iframe_loader",
          src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
          height: "0px",
          input_mapping: {
            saved: "context.policy-a8908_notify_address_saved",
            entry: "policy-a8908_notify_address_entry"
          },
          meta_data: {
            onRegistered: "inputData = inputData || {}; var s = inputData.saved; var has = s && (typeof s !== 'object' || Object.keys(s).some(function (k) { return !!s[k]; })); return has ? s : (inputData.entry || null);",
            onUpdated: "inputData = inputData || {}; var s = inputData.saved; var has = s && (typeof s !== 'object' || Object.keys(s).some(function (k) { return !!s[k]; })); return has ? s : (inputData.entry || null);"
          }
        },
        {
          id: "policy-a8908_notify_address_line",
          type: "iframe_loader",
          src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
          height: "0px",
          input_mapping: {
            address: "policy-a8908_notify_address"
          },
          meta_data: {
            onRegistered: "inputData = inputData || {}; var a = inputData.address || {}; var num = [a.unit_number, a.building_number].filter(function (x) { return !!x; }).join('-'); var line = [num, a.street_name].filter(function (x) { return !!x; }).join(' '); return line || null;",
            onUpdated: "inputData = inputData || {}; var a = inputData.address || {}; var num = [a.unit_number, a.building_number].filter(function (x) { return !!x; }).join('-'); var line = [num, a.street_name].filter(function (x) { return !!x; }).join(' '); return line || null;"
          }
        },
        {
          id: "policy-a8908_notify_location_entry",
          type: "free_text_field",
          label: "The physical location of the residence or principal place of business, if the address is a P.O. box",
          max_length: 101,
          display_if: {
            $and: [
              {
                "context.application_form": "17-8908"
              },
              {
                "policy-a8908_notify_address_option": "other"
              },
              {
                "context.policy-a8908_notify_location_saved": {
                  $truthy: false
                }
              }
            ]
          },
          eim: {
            pipeline_association_label: "Policy",
            field_key: "policy-a8908_notify_location"
          }
        },
        {
          id: "policy-a8908_notify_location",
          type: "iframe_loader",
          src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
          height: "0px",
          input_mapping: {
            saved: "context.policy-a8908_notify_location_saved",
            entry: "policy-a8908_notify_location_entry"
          },
          meta_data: {
            onRegistered: "inputData = inputData || {}; var s = inputData.saved; var has = s && (typeof s !== 'object' || Object.keys(s).some(function (k) { return !!s[k]; })); return has ? s : (inputData.entry || null);",
            onUpdated: "inputData = inputData || {}; var s = inputData.saved; var has = s && (typeof s !== 'object' || Object.keys(s).some(function (k) { return !!s[k]; })); return has ? s : (inputData.entry || null);"
          }
        },
        {
          id: "policy-advisor_is_witness_entry",
          type: "radio_group",
          title: "Is the advisor the witness?",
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
          },
          display_if: {
            "context.policy-advisor_is_witness_saved": {
              $truthy: false
            }
          },
          eim: {
            pipeline_association_label: "Policy",
            field_key: "policy-advisor_is_witness"
          }
        },
        {
          id: "policy-advisor_is_witness",
          type: "iframe_loader",
          src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
          height: "0px",
          input_mapping: {
            saved: "context.policy-advisor_is_witness_saved",
            entry: "policy-advisor_is_witness_entry"
          },
          meta_data: {
            onRegistered: "inputData = inputData || {}; var s = inputData.saved; var has = s && (typeof s !== 'object' || Object.keys(s).some(function (k) { return !!s[k]; })); return has ? s : (inputData.entry || null);",
            onUpdated: "inputData = inputData || {}; var s = inputData.saved; var has = s && (typeof s !== 'object' || Object.keys(s).some(function (k) { return !!s[k]; })); return has ? s : (inputData.entry || null);"
          }
        },
        {
          id: "witness-email_entry",
          type: "free_text_field",
          label: "Witness’s email address",
          validation: "email",
          required: true,
          errors: {
            invalid_value: "Enter a valid value",
            field_required: "Required"
          },
          display_if: {
            $and: [
              {
                "policy-advisor_is_witness": "no"
              },
              {
                "context.witness-email_saved": {
                  $truthy: false
                }
              }
            ]
          },
          eim: {
            pipeline_association_label: "Policy",
            field_key: "policy-witness_email"
          }
        },
        {
          id: "witness-email",
          type: "iframe_loader",
          src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
          height: "0px",
          input_mapping: {
            saved: "context.witness-email_saved",
            entry: "witness-email_entry"
          },
          meta_data: {
            onRegistered: "inputData = inputData || {}; var s = inputData.saved; var has = s && (typeof s !== 'object' || Object.keys(s).some(function (k) { return !!s[k]; })); return has ? s : (inputData.entry || null);",
            onUpdated: "inputData = inputData || {}; var s = inputData.saved; var has = s && (typeof s !== 'object' || Object.keys(s).some(function (k) { return !!s[k]; })); return has ? s : (inputData.entry || null);"
          }
        },
        {
          id: "policy-witness_note",
          type: "form_note",
          value: "The witness gets their own link to sign as witness, after the client.",
          display_if: {
            "policy-advisor_is_witness": "no"
          }
        }
      ],
      next: role_key === "data_entry" ? "life_event_review_page" : "investor_1_signing_location_page"
    },
    {
      id: "life_event_review_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Advisor Data Entry Review",
      sidebar_section: "Advisor Data Entry Review",
      fullsize: true,
      fields: [
        {
          id: "review",
          type: "data_injector",
          value: "Internal"
        },
        {
          id: "advisor_entry-review_note",
          type: "form_paragraph",
          value: "Review the update and sign to confirm it. If the beneficiaries change, the client (and any joint owner) is then sent the update to sign."
        },
        {
          id: "advisor_entry-sig",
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
      should_compile: role_key === "data_entry"
    },
    {
      id: "investor_1-review_and_sign_fragment",
      type: "fragment_inclusion",
      fragment_name: "local-fragments/review_and_sign",
      fragment_params: {
        role_key: "investor_1"
      },
      should_compile: role_key === "investor_1"
    }
  ].filter(({ should_compile }) => should_compile || should_compile === undefined);

  removeShouldCompile(pages);
  return pages;
};
