/**
 * The Life Event launch form: client, policy, spouse and household selections, the life events (several
 * can be checked), who completes the update, and the policy context the shared beneficiary fragments read
 * (coverage, policy-plan_type, second_insured, application_form and the rider answers), taken from the picked Policy.
 *
 * fragment_params:
 *
 * @param {String} role_key - state
 */
import { removeShouldCompile } from "fragment-utils/removeShouldCompile/index.js";

export default ({ fragment_params }) => {
  const { role_key } = fragment_params;

  let pages = [
    {
      id: "life_event_launch_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Launch a life event update",
      sidebar_section: "Launch",
      fields: [
        {
          id: "advisor",
          type: "fpa_field",
          label: "Advisor",
          entity_type: "Employee",
          entity_label: "Advisor",
          headers: [
            {
              id: "employee-name.first_name",
              label: "First name"
            },
            {
              id: "employee-name.last_name",
              label: "Last name"
            },
            {
              id: "employee-advisor_code",
              label: "Advisor code"
            }
          ],
          eager_loading: true,
          required: true,
          pre_fill_required: true,
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "investor_1",
          type: "fpa_field",
          label: "Client (the person with the life event)",
          entity_type: "Investor",
          entity_label: "Investor 1",
          headers: [
            {
              id: "first_name",
              label: "First name",
              translation_mapping_key: "investor-name.first_name"
            },
            {
              id: "last_name",
              label: "Last name",
              translation_mapping_key: "investor-name.last_name"
            },
            {
              id: "investor-birthdate",
              label: "Date of birth"
            },
            {
              id: "investor_id",
              label: "Investor ID"
            }
          ],
          eager_loading: true,
          required: true,
          pre_fill_required: true,
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "policy",
          type: "fpa_field",
          label: "Policy being updated",
          entity_type: "CustomEntityInstance",
          entity_label: "Policy",
          headers: [
            {
              id: "entity_name",
              label: "Policy"
            },
            {
              id: "policy_id",
              label: "Policy ID"
            },
            {
              id: "policy-policy_number",
              label: "Canada Life policy number"
            }
          ],
          eager_loading: true,
          required: true,
          pre_fill_required: true,
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "spouse",
          type: "fpa_field",
          label: "Spouse or partner they’re marrying (optional: pick them only if they already have an Investor record)",
          display_if: {
            "life_event.marriage": "marriage"
          },
          entity_type: "Investor",
          entity_label: "Spouse",
          headers: [
            {
              id: "first_name",
              label: "First name",
              translation_mapping_key: "investor-name.first_name"
            },
            {
              id: "last_name",
              label: "Last name",
              translation_mapping_key: "investor-name.last_name"
            },
            {
              id: "investor-birthdate",
              label: "Date of birth"
            },
            {
              id: "investor_id",
              label: "Investor ID"
            }
          ],
          eager_loading: true
        },
        {
          id: "investor_1-investor_id_sync",
          type: "eim_sync_field",
          eim: {
            field_key: "investor_id",
            primitive_type: "EIM::String",
            pipeline_association_label: "Investor 1"
          }
        },
        {
          id: "investor_1-record_name",
          type: "multi_eim_sync_field",
          eim: {
            pipeline_association_label: "Investor 1",
            field_keys: {
              first_name: {
                field_key: "investor-name.first_name",
                primitive_type: "EIM::String"
              },
              last_name: {
                field_key: "investor-name.last_name",
                primitive_type: "EIM::String"
              }
            }
          }
        },
        {
          id: "investor_1-record_birthdate",
          type: "eim_sync_field",
          eim: {
            field_key: "investor-birthdate",
            primitive_type: "EIM::Date",
            pipeline_association_label: "Investor 1"
          }
        },
        {
          id: "investor_1-record_email",
          type: "eim_sync_field",
          eim: {
            field_key: "investor-email",
            primitive_type: "EIM::String",
            pipeline_association_label: "Investor 1"
          }
        },
        {
          id: "investor_1-record_marital_status",
          type: "eim_sync_field",
          eim: {
            field_key: "investor-marital_status",
            primitive_type: "EIM::String",
            pipeline_association_label: "Investor 1"
          }
        },
        {
          id: "policy-policy_id_sync",
          type: "eim_sync_field",
          eim: {
            field_key: "policy_id",
            primitive_type: "EIM::String",
            pipeline_association_label: "Policy"
          }
        },
        {
          id: "policy-related_investor_ids_sync",
          type: "eim_sync_field",
          eim: {
            field_key: "related_investor_ids",
            primitive_type: "EIM::StringArray",
            pipeline_association_label: "Policy"
          }
        },
        {
          id: "policy-type_sync",
          type: "eim_sync_field",
          eim: {
            field_key: "policy-type",
            primitive_type: "EIM::StringArray",
            pipeline_association_label: "Policy"
          }
        },
        {
          id: "policy-plan_type",
          type: "eim_sync_field",
          eim: {
            field_key: "policy-plan_type",
            primitive_type: "EIM::String",
            pipeline_association_label: "Policy"
          }
        },
        {
          id: "policy-a8908_add_rider_sync",
          type: "eim_sync_field",
          eim: {
            field_key: "policy-a8908_add_rider",
            primitive_type: "EIM::String",
            pipeline_association_label: "Policy"
          }
        },
        {
          id: "policy-children_added_sync",
          type: "eim_sync_field",
          eim: {
            field_key: "policy-children_added",
            primitive_type: "EIM::String",
            pipeline_association_label: "Policy"
          }
        },
        {
          id: "policy-children_count_sync",
          type: "eim_sync_field",
          eim: {
            field_key: "policy-children_count",
            primitive_type: "EIM::String",
            pipeline_association_label: "Policy"
          }
        },
        {
          id: "child_1-a8908_term_rider_sync",
          type: "eim_sync_field",
          eim: {
            field_key: "policy-child_1_a8908_term_rider",
            primitive_type: "EIM::String",
            pipeline_association_label: "Policy"
          }
        },
        {
          id: "child_2-a8908_term_rider_sync",
          type: "eim_sync_field",
          eim: {
            field_key: "policy-child_2_a8908_term_rider",
            primitive_type: "EIM::String",
            pipeline_association_label: "Policy"
          }
        },
        {
          id: "child_3-a8908_term_rider_sync",
          type: "eim_sync_field",
          eim: {
            field_key: "policy-child_3_a8908_term_rider",
            primitive_type: "EIM::String",
            pipeline_association_label: "Policy"
          }
        },
        {
          id: "child_4-a8908_term_rider_sync",
          type: "eim_sync_field",
          eim: {
            field_key: "policy-child_4_a8908_term_rider",
            primitive_type: "EIM::String",
            pipeline_association_label: "Policy"
          }
        },
        {
          id: "spouse-picked_investor_id_sync",
          type: "eim_sync_field",
          eim: {
            field_key: "investor_id",
            primitive_type: "EIM::String",
            pipeline_association_label: "Spouse"
          }
        },
        {
          id: "spouse-picked_record_name",
          type: "multi_eim_sync_field",
          eim: {
            pipeline_association_label: "Spouse",
            field_keys: {
              first_name: {
                field_key: "investor-name.first_name",
                primitive_type: "EIM::String"
              },
              last_name: {
                field_key: "investor-name.last_name",
                primitive_type: "EIM::String"
              }
            }
          }
        },
        {
          id: "spouse-picked_record_birthdate",
          type: "eim_sync_field",
          eim: {
            field_key: "investor-birthdate",
            primitive_type: "EIM::Date",
            pipeline_association_label: "Spouse"
          }
        },
        {
          id: "spouse-related_investor_id_sync",
          type: "eim_sync_field",
          eim: {
            field_key: "investor_id",
            primitive_type: "EIM::String",
            pipeline_association_label: "Investor 1",
            relationship: {
              name: "Spouse",
              position: 0
            }
          }
        },
        {
          id: "spouse-related_record_name",
          type: "multi_eim_sync_field",
          eim: {
            pipeline_association_label: "Investor 1",
            relationship: {
              name: "Spouse",
              position: 0
            },
            field_keys: {
              first_name: {
                field_key: "investor-name.first_name",
                primitive_type: "EIM::String"
              },
              last_name: {
                field_key: "investor-name.last_name",
                primitive_type: "EIM::String"
              }
            }
          }
        },
        {
          id: "spouse-related_record_birthdate",
          type: "eim_sync_field",
          eim: {
            field_key: "investor-birthdate",
            primitive_type: "EIM::Date",
            pipeline_association_label: "Investor 1",
            relationship: {
              name: "Spouse",
              position: 0
            }
          }
        },
        {
          id: "spouse-investor_id_sync",
          type: "iframe_loader",
          src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
          height: "0px",
          input_mapping: {
            event: "life_event",
            picked: "spouse-picked_investor_id_sync",
            related: "spouse-related_investor_id_sync"
          },
          meta_data: {
            onRegistered: "inputData = inputData || {}; var e = inputData.event || {}; var v = e.marriage ? inputData.picked : inputData.related; return v ? v : null;",
            onUpdated: "inputData = inputData || {}; var e = inputData.event || {}; var v = e.marriage ? inputData.picked : inputData.related; return v ? v : null;"
          }
        },
        {
          id: "spouse-record_name",
          type: "iframe_loader",
          src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
          height: "0px",
          input_mapping: {
            event: "life_event",
            picked: "spouse-picked_record_name",
            related: "spouse-related_record_name"
          },
          meta_data: {
            onRegistered: "inputData = inputData || {}; var e = inputData.event || {}; var v = e.marriage ? inputData.picked : inputData.related; return v ? v : null;",
            onUpdated: "inputData = inputData || {}; var e = inputData.event || {}; var v = e.marriage ? inputData.picked : inputData.related; return v ? v : null;"
          }
        },
        {
          id: "spouse-record_birthdate",
          type: "iframe_loader",
          src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
          height: "0px",
          input_mapping: {
            event: "life_event",
            picked: "spouse-picked_record_birthdate",
            related: "spouse-related_record_birthdate"
          },
          meta_data: {
            onRegistered: "inputData = inputData || {}; var e = inputData.event || {}; var v = e.marriage ? inputData.picked : inputData.related; return v ? v : null;",
            onUpdated: "inputData = inputData || {}; var e = inputData.event || {}; var v = e.marriage ? inputData.picked : inputData.related; return v ? v : null;"
          }
        },
        {
          id: "household-household_id_sync",
          type: "eim_sync_field",
          eim: {
            field_key: "household_id",
            primitive_type: "EIM::String",
            pipeline_association_label: "Policy",
            relationship: {
              name: "Policy Household",
              position: 0
            }
          }
        },
        {
          id: "household-related_investor_ids_sync",
          type: "eim_sync_field",
          eim: {
            field_key: "related_investor_ids",
            primitive_type: "EIM::StringArray",
            pipeline_association_label: "Policy",
            relationship: {
              name: "Policy Household",
              position: 0
            }
          }
        },
        {
          id: "advisor-employee_record",
          type: "multi_eim_sync_field",
          eim: {
            pipeline_association_label: "Advisor",
            field_keys: {
              first_name: {
                field_key: "employee-name.first_name",
                primitive_type: "EIM::String"
              },
              last_name: {
                field_key: "employee-name.last_name",
                primitive_type: "EIM::String"
              },
              email: {
                field_key: "employee-email",
                primitive_type: "EIM::String"
              },
              advisor_code: {
                field_key: "employee-advisor_code",
                primitive_type: "EIM::String"
              }
            }
          }
        },
        {
          id: "investor_1-record_check",
          type: "iframe_loader",
          src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
          height: "0px",
          input_mapping: {
            investor_1_id: "investor_1-investor_id_sync"
          },
          meta_data: {
            onRegistered: "inputData = inputData || {}; return inputData.investor_1_id ? true : false;",
            onUpdated: "inputData = inputData || {}; return inputData.investor_1_id ? true : false;"
          },
          required: true,
          errors: {
            field_required: "The client picked has no Investor ID. Create the client with the Investor creation form, then pick them again."
          }
        },
        {
          id: "policy-client_check",
          type: "iframe_loader",
          src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
          height: "0px",
          input_mapping: {
            investor_1_id: "investor_1-investor_id_sync",
            policy_id: "policy-policy_id_sync",
            related: "policy-related_investor_ids_sync"
          },
          meta_data: {
            onRegistered: "inputData = inputData || {}; if (!inputData.investor_1_id || !inputData.policy_id) { return false; } var r = inputData.related; var list = Array.isArray(r) ? r.filter(function (x) { return !!x; }).map(String) : (r ? [String(r)] : []); return list.indexOf(String(inputData.investor_1_id)) !== -1;",
            onUpdated: "inputData = inputData || {}; if (!inputData.investor_1_id || !inputData.policy_id) { return false; } var r = inputData.related; var list = Array.isArray(r) ? r.filter(function (x) { return !!x; }).map(String) : (r ? [String(r)] : []); return list.indexOf(String(inputData.investor_1_id)) !== -1;"
          },
          required: true,
          errors: {
            field_required: "Pick a policy (with a Policy ID) that the client is insured under."
          }
        },
        {
          id: "insured_pos0-investor_id_sync",
          type: "eim_sync_field",
          eim: {
            field_key: "investor_id",
            primitive_type: "EIM::String",
            pipeline_association_label: "Policy",
            relationship: {
              name: "Insured Investors",
              position: 0
            }
          }
        },
        {
          id: "insured_pos1-investor_id_sync",
          type: "eim_sync_field",
          eim: {
            field_key: "investor_id",
            primitive_type: "EIM::String",
            pipeline_association_label: "Policy",
            relationship: {
              name: "Insured Investors",
              position: 1
            }
          }
        },
        {
          id: "policy-first_insured_id_sync",
          type: "eim_sync_field",
          eim: {
            field_key: "policy-first_insured_id",
            primitive_type: "EIM::String",
            pipeline_association_label: "Policy"
          }
        },
        {
          id: "policy-second_insured_id_sync",
          type: "eim_sync_field",
          eim: {
            field_key: "policy-second_insured_id",
            primitive_type: "EIM::String",
            pipeline_association_label: "Policy"
          }
        },
        {
          id: "investor_2-investor_id_sync",
          type: "iframe_loader",
          src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
          height: "0px",
          input_mapping: {
            client: "investor_1-investor_id_sync",
            saved: "policy-second_insured_id_sync",
            saved_first: "policy-first_insured_id_sync",
            id0: "insured_pos0-investor_id_sync",
            id1: "insured_pos1-investor_id_sync"
          },
          meta_data: {
            onRegistered: "inputData = inputData || {}; var c = String(inputData.client || ''); if (inputData.saved && String(inputData.saved) !== c) { return String(inputData.saved); } if (inputData.saved_first && String(inputData.saved_first) !== c) { return String(inputData.saved_first); } if (inputData.id0 && String(inputData.id0) !== c) { return String(inputData.id0); } if (inputData.id1 && String(inputData.id1) !== c) { return String(inputData.id1); } return null;",
            onUpdated: "inputData = inputData || {}; var c = String(inputData.client || ''); if (inputData.saved && String(inputData.saved) !== c) { return String(inputData.saved); } if (inputData.saved_first && String(inputData.saved_first) !== c) { return String(inputData.saved_first); } if (inputData.id0 && String(inputData.id0) !== c) { return String(inputData.id0); } if (inputData.id1 && String(inputData.id1) !== c) { return String(inputData.id1); } return null;"
          }
        },
        {
          id: "policy-first_insured_id_ifl",
          type: "iframe_loader",
          src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
          height: "0px",
          input_mapping: {
            investor_1_id: "investor_1-investor_id_sync"
          },
          meta_data: {
            onRegistered: "inputData = inputData || {}; if (!inputData.investor_1_id) { return null; } return {code: String(inputData.investor_1_id)};",
            onUpdated: "inputData = inputData || {}; if (!inputData.investor_1_id) { return null; } return {code: String(inputData.investor_1_id)};"
          },
          display_if: {
            "policy-first_insured_id_sync": {
              $truthy: false
            }
          },
          eim: {
            pipeline_association_label: "Policy",
            field_keys: {
              code: {
                field_key: "policy-first_insured_id",
                primitive_type: "EIM::String"
              }
            }
          }
        },
        {
          id: "policy-second_insured_id_ifl",
          type: "iframe_loader",
          src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
          height: "0px",
          input_mapping: {
            investor_2_id: "investor_2-investor_id_sync"
          },
          meta_data: {
            onRegistered: "inputData = inputData || {}; if (!inputData.investor_2_id) { return null; } return {code: String(inputData.investor_2_id)};",
            onUpdated: "inputData = inputData || {}; if (!inputData.investor_2_id) { return null; } return {code: String(inputData.investor_2_id)};"
          },
          display_if: {
            "policy-second_insured_id_sync": {
              $truthy: false
            }
          },
          eim: {
            pipeline_association_label: "Policy",
            field_keys: {
              code: {
                field_key: "policy-second_insured_id",
                primitive_type: "EIM::String"
              }
            }
          }
        },
        {
          id: "spouse-record_check",
          type: "iframe_loader",
          src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
          height: "0px",
          input_mapping: {
            investor_1_id: "investor_1-investor_id_sync",
            spouse_id: "spouse-investor_id_sync"
          },
          meta_data: {
            onRegistered: "inputData = inputData || {}; if (!inputData.spouse_id) { return true; } return String(inputData.spouse_id) !== String(inputData.investor_1_id || '');",
            onUpdated: "inputData = inputData || {}; if (!inputData.spouse_id) { return true; } return String(inputData.spouse_id) !== String(inputData.investor_1_id || '');"
          },
          required: true,
          errors: {
            field_required: "The spouse or partner can’t be the same person as the client."
          }
        },
        {
          id: "investor_1-current_marital_status",
          type: "radio_group",
          title: "Client’s current marital status",
          options: [
            {
              value: "single",
              label: "Single"
            },
            {
              value: "married",
              label: "Married"
            },
            {
              value: "common_law",
              label: "Common-law"
            },
            {
              value: "widowed",
              label: "Widow or widower"
            },
            {
              value: "separated",
              label: "Separated"
            },
            {
              value: "divorced",
              label: "Divorced"
            }
          ],
          binding: [{ condition: { "investor_1-record_marital_status": { $truthy: true } }, copy_value: "investor_1-record_marital_status" }],
          editable: false,
          required: true,
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "investor_1-current_marital_status_note",
          type: "form_note",
          value: "The client’s record has no marital status yet. Choose their status before the life event; the life events offered below depend on it.",
          display_if: {
            "investor_1-record_marital_status": {
              $truthy: false
            }
          }
        },
        {
          id: "life_event",
          type: "checkbox_group",
          title: "What life events are being recorded? Check all that apply.",
          options: [
            {
              value: "marriage",
              label: "Marriage or common-law relationship",
              display_if: {
                $not: {
                  "investor_1-current_marital_status": {
                    $in: [
                      "married",
                      "common_law"
                    ]
                  }
                }
              }
            },
            {
              value: "separation_divorce",
              label: "Separation or divorce",
              display_if: {
                "investor_1-current_marital_status": {
                  $in: [
                    "married",
                    "common_law",
                    "separated"
                  ]
                }
              }
            },
            {
              value: "spouse_death",
              label: "Death of a spouse or partner",
              display_if: {
                "investor_1-current_marital_status": {
                  $in: [
                    "married",
                    "common_law",
                    "separated"
                  ]
                }
              }
            },
            {
              value: "name_change",
              label: "Legal name change only"
            },
            {
              value: "birth_adoption",
              label: "Birth or adoption of a child"
            },
            {
              value: "move",
              label: "Move to a new address or province"
            },
            {
              value: "contact_change",
              label: "Change of address, phone number or email"
            },
            {
              value: "employment_change",
              label: "Change of job or retirement"
            },
            {
              value: "leaving_canada",
              label: "Moving outside Canada"
            },
            {
              value: "beneficiary_change",
              label: "Change of beneficiary"
            },
            {
              value: "beneficiary_death",
              label: "Death of a beneficiary"
            }
          ],
          pre_fill_required: true,
          required: true,
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "workflow_pathway",
          type: "radio_group",
          title: "Pathway",
          options: [
            {
              value: "life_event",
              label: "Life Event Update"
            }
          ],
          default: [{ value: "life_event" }],
          pre_fill_required: true,
          required: true,
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "advisor_or_client_driven",
          type: "radio_group",
          title: "Who completes the update?",
          options: [
            {
              value: "advisor_led",
              label: "The advisor enters the update; the client signs only if a document is needed"
            },
            {
              value: "client_led",
              label: "The client enters the update, and signs if a document is needed"
            }
          ],
          pre_fill_required: true,
          required: true,
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "investor_1-signer_email",
          type: "free_text_field",
          label: "Client’s email address (for entering the update or signing)",
          validation: "email",
          binding: [{ condition: { "investor_1-record_email": { $truthy: true } }, copy_value: "investor_1-record_email" }],
          required: true,
          errors: {
            invalid_value: "Enter a valid value",
            field_required: "Required"
          }
        },
        {
          id: "coverage",
          type: "iframe_loader",
          src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
          height: "0px",
          input_mapping: {
            types: "policy-type_sync"
          },
          meta_data: {
            onRegistered: "inputData = inputData || {}; var t = inputData.types; var list = Array.isArray(t) ? t.filter(function (x) { return !!x; }).map(String) : (t ? [String(t)] : []); var out = {}; list.forEach(function (v) { if (['life', 'critical_illness', 'disability'].indexOf(v) !== -1) { out[v] = v; } }); return out;",
            onUpdated: "inputData = inputData || {}; var t = inputData.types; var list = Array.isArray(t) ? t.filter(function (x) { return !!x; }).map(String) : (t ? [String(t)] : []); var out = {}; list.forEach(function (v) { if (['life', 'critical_illness', 'disability'].indexOf(v) !== -1) { out[v] = v; } }); return out;"
          }
        },
        {
          id: "second_insured",
          type: "iframe_loader",
          src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
          height: "0px",
          input_mapping: {
            related: "policy-related_investor_ids_sync"
          },
          meta_data: {
            onRegistered: "inputData = inputData || {}; var r = inputData.related; var list = Array.isArray(r) ? r.filter(function (x) { return !!x; }) : (r ? [r] : []); return list.length > 1 ? 'yes' : 'no';",
            onUpdated: "inputData = inputData || {}; var r = inputData.related; var list = Array.isArray(r) ? r.filter(function (x) { return !!x; }) : (r ? [r] : []); return list.length > 1 ? 'yes' : 'no';"
          }
        },
        {
          id: "application_form",
          type: "data_injector",
          value: "17-8908",
          display_if: {
            $or: [
              {
                "coverage.critical_illness": "critical_illness"
              },
              {
                "coverage.disability": "disability"
              }
            ]
          }
        },
        {
          id: "application_form",
          type: "data_injector",
          value: "17-8921",
          display_if: {
            $and: [
              {
                "coverage.critical_illness": {
                  $ne: "critical_illness"
                }
              },
              {
                "coverage.disability": {
                  $ne: "disability"
                }
              }
            ]
          }
        },
        {
          id: "household_id_generator",
          type: "iframe_loader",
          src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
          height: "0px",
          input_mapping: {},
          meta_data: {
            onRegistered: "if (value) { return value; } let result = (Date.now().toString(36)); return {code: result};",
            onUpdated: "if (value) { return value; } let result = (Date.now().toString(36)); return {code: result};"
          },
          required: true,
          errors: {
            field_required: "Household ID generation error"
          },
          display_if: {
            $and: [
              {
                "life_event.marriage": "marriage"
              },
              {
                "household-household_id_sync": {
                  $truthy: false
                }
              }
            ]
          },
          eim: {
            pipeline_association_label: "Policy",
            relationship: {
              name: "Policy Household",
              position: 0
            },
            field_keys: {
              code: {
                field_key: "household_id",
                primitive_type: "EIM::String"
              }
            }
          }
        },
        {
          id: "household-name_ifl",
          type: "iframe_loader",
          src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
          height: "0px",
          input_mapping: {
            last_name: "investor_1-record_name.last_name"
          },
          meta_data: {
            onRegistered: "inputData = inputData || {}; var ln = inputData.last_name; if (!ln) { return null; } return {name: String(ln) + ' Household'};",
            onUpdated: "inputData = inputData || {}; var ln = inputData.last_name; if (!ln) { return null; } return {name: String(ln) + ' Household'};"
          },
          required: true,
          errors: {
            field_required: "Could not name the new household"
          },
          display_if: {
            $and: [
              {
                "life_event.marriage": "marriage"
              },
              {
                "household-household_id_sync": {
                  $truthy: false
                }
              }
            ]
          },
          eim: {
            pipeline_association_label: "Policy",
            relationship: {
              name: "Policy Household",
              position: 0
            },
            field_keys: {
              name: {
                field_key: "household-name",
                primitive_type: "EIM::String"
              }
            }
          }
        },
        {
          id: "household-related_investor_ids_ifl",
          type: "iframe_loader",
          src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
          height: "0px",
          input_mapping: {
            existing: "household-related_investor_ids_sync",
            investor_1_id: "investor_1-investor_id_sync",
            spouse_id: "spouse-investor_id_sync"
          },
          meta_data: {
            onRegistered: "inputData = inputData || {}; var ex = inputData.existing; var list = Array.isArray(ex) ? ex.filter(function (x) { return !!x; }).map(String) : (ex ? [String(ex)] : []); if (!inputData.investor_1_id) { return null; } [inputData.investor_1_id, inputData.spouse_id].forEach(function (a) { if (a && list.indexOf(String(a)) === -1) { list.push(String(a)); } }); return {list: list};",
            onUpdated: "inputData = inputData || {}; var ex = inputData.existing; var list = Array.isArray(ex) ? ex.filter(function (x) { return !!x; }).map(String) : (ex ? [String(ex)] : []); if (!inputData.investor_1_id) { return null; } [inputData.investor_1_id, inputData.spouse_id].forEach(function (a) { if (a && list.indexOf(String(a)) === -1) { list.push(String(a)); } }); return {list: list};"
          },
          required: true,
          errors: {
            field_required: "Could not add the client and their spouse or partner to the household"
          },
          display_if: {
            "life_event.marriage": "marriage"
          },
          eim: {
            pipeline_association_label: "Policy",
            relationship: {
              name: "Policy Household",
              position: 0
            },
            field_keys: {
              list: {
                field_key: "related_investor_ids",
                primitive_type: "EIM::StringArray"
              }
            }
          }
        },
        {
          id: "policy-household_id_ifl",
          type: "iframe_loader",
          src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
          height: "0px",
          input_mapping: {
            household_id: "household-household_id_sync",
            new_household_id: "household_id_generator.code"
          },
          meta_data: {
            onRegistered: "inputData = inputData || {}; var hh = inputData.household_id || inputData.new_household_id; if (!hh) { return null; } return {code: String(hh)};",
            onUpdated: "inputData = inputData || {}; var hh = inputData.household_id || inputData.new_household_id; if (!hh) { return null; } return {code: String(hh)};"
          },
          required: true,
          errors: {
            field_required: "Could not link the policy to the household"
          },
          display_if: {
            "life_event.marriage": "marriage"
          },
          eim: {
            pipeline_association_label: "Policy",
            field_keys: {
              code: {
                field_key: "household_id",
                primitive_type: "EIM::String"
              }
            }
          }
        },
        {
          id: "investor_1-spouse_investor_id_ifl",
          type: "iframe_loader",
          src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
          height: "0px",
          input_mapping: {
            spouse_id: "spouse-investor_id_sync"
          },
          meta_data: {
            onRegistered: "inputData = inputData || {}; if (!inputData.spouse_id) { return null; } return {code: String(inputData.spouse_id)};",
            onUpdated: "inputData = inputData || {}; if (!inputData.spouse_id) { return null; } return {code: String(inputData.spouse_id)};"
          },
          required: true,
          errors: {
            field_required: "Could not link the spouse or partner to the client"
          },
          display_if: {
            $and: [
              {
                "life_event.marriage": "marriage"
              },
              {
                "spouse-investor_id_sync": {
                  $truthy: true
                }
              }
            ]
          },
          eim: {
            pipeline_association_label: "Investor 1",
            field_keys: {
              code: {
                field_key: "investor-spouse_investor_id",
                primitive_type: "EIM::String"
              }
            }
          }
        },
        {
          id: "spouse-spouse_investor_id_ifl",
          type: "iframe_loader",
          src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
          height: "0px",
          input_mapping: {
            investor_1_id: "investor_1-investor_id_sync"
          },
          meta_data: {
            onRegistered: "inputData = inputData || {}; if (!inputData.investor_1_id) { return null; } return {code: String(inputData.investor_1_id)};",
            onUpdated: "inputData = inputData || {}; if (!inputData.investor_1_id) { return null; } return {code: String(inputData.investor_1_id)};"
          },
          required: true,
          errors: {
            field_required: "Could not link the client to the spouse or partner"
          },
          display_if: {
            $and: [
              {
                "life_event.marriage": "marriage"
              },
              {
                "spouse-investor_id_sync": {
                  $truthy: true
                }
              }
            ]
          },
          eim: {
            pipeline_association_label: "Spouse",
            field_keys: {
              code: {
                field_key: "investor-spouse_investor_id",
                primitive_type: "EIM::String"
              }
            }
          }
        },
        {
          id: "investor_1-advisor_info_consent_saved",
          type: "eim_sync_field",
          eim: {
            field_key: "policy-investor_1_advisor_info_consent",
            primitive_type: "EIM::String",
            pipeline_association_label: "Policy"
          }
        },
        {
          id: "investor_2-advisor_info_consent_saved",
          type: "eim_sync_field",
          eim: {
            field_key: "policy-investor_2_advisor_info_consent",
            primitive_type: "EIM::String",
            pipeline_association_label: "Policy"
          }
        },
        {
          id: "policy-minor_child_advisor_info_consent_saved",
          type: "eim_sync_field",
          eim: {
            field_key: "policy-minor_child_advisor_info_consent",
            primitive_type: "EIM::String",
            pipeline_association_label: "Policy"
          }
        },
        {
          id: "investor_1-translator_saved",
          type: "eim_sync_field",
          eim: {
            field_key: "policy-investor_1_translator",
            primitive_type: "EIM::String",
            pipeline_association_label: "Policy"
          }
        },
        {
          id: "investor_1-translator_name_saved",
          type: "multi_eim_sync_field",
          eim: {
            pipeline_association_label: "Policy",
            field_keys: {
              first_name: {
                field_key: "policy-investor_1_translator_name.first_name",
                primitive_type: "EIM::String"
              },
              last_name: {
                field_key: "policy-investor_1_translator_name.last_name",
                primitive_type: "EIM::String"
              }
            }
          }
        },
        {
          id: "investor_1-translator_name_saved_has",
          type: "iframe_loader",
          src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
          height: "0px",
          input_mapping: {
            saved: "investor_1-translator_name_saved"
          },
          meta_data: {
            onRegistered: "inputData = inputData || {}; var s = inputData.saved || {}; return Object.keys(s).some(function (k) { return !!s[k]; }) ? 'yes' : null;",
            onUpdated: "inputData = inputData || {}; var s = inputData.saved || {}; return Object.keys(s).some(function (k) { return !!s[k]; }) ? 'yes' : null;"
          }
        },
        {
          id: "investor_1-translator_relationship_saved",
          type: "eim_sync_field",
          eim: {
            field_key: "policy-investor_1_translator_relationship",
            primitive_type: "EIM::String",
            pipeline_association_label: "Policy"
          }
        },
        {
          id: "policy-a8908_notify_address_option_saved",
          type: "eim_sync_field",
          eim: {
            field_key: "policy-a8908_notify_address_option",
            primitive_type: "EIM::String",
            pipeline_association_label: "Policy"
          }
        },
        {
          id: "policy-a8908_notify_address_saved",
          type: "multi_eim_sync_field",
          eim: {
            pipeline_association_label: "Policy",
            field_keys: {
              building_number: {
                field_key: "policy-a8908_notify_address.building_number",
                primitive_type: "EIM::String"
              },
              city: {
                field_key: "policy-a8908_notify_address.city",
                primitive_type: "EIM::String"
              },
              country: {
                field_key: "policy-a8908_notify_address.country",
                primitive_type: "EIM::String"
              },
              postal_code: {
                field_key: "policy-a8908_notify_address.postal_code",
                primitive_type: "EIM::String"
              },
              state_province_code: {
                field_key: "policy-a8908_notify_address.state_province_code",
                primitive_type: "EIM::String"
              },
              street_name: {
                field_key: "policy-a8908_notify_address.street_name",
                primitive_type: "EIM::String"
              },
              unit_number: {
                field_key: "policy-a8908_notify_address.unit_number",
                primitive_type: "EIM::String"
              }
            }
          }
        },
        {
          id: "policy-a8908_notify_address_saved_has",
          type: "iframe_loader",
          src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
          height: "0px",
          input_mapping: {
            saved: "policy-a8908_notify_address_saved"
          },
          meta_data: {
            onRegistered: "inputData = inputData || {}; var s = inputData.saved || {}; return Object.keys(s).some(function (k) { return !!s[k]; }) ? 'yes' : null;",
            onUpdated: "inputData = inputData || {}; var s = inputData.saved || {}; return Object.keys(s).some(function (k) { return !!s[k]; }) ? 'yes' : null;"
          }
        },
        {
          id: "policy-a8908_notify_location_saved",
          type: "eim_sync_field",
          eim: {
            field_key: "policy-a8908_notify_location",
            primitive_type: "EIM::String",
            pipeline_association_label: "Policy"
          }
        },
        {
          id: "policy-advisor_is_witness_saved",
          type: "eim_sync_field",
          eim: {
            field_key: "policy-advisor_is_witness",
            primitive_type: "EIM::String",
            pipeline_association_label: "Policy"
          }
        },
        {
          id: "witness-email_saved",
          type: "eim_sync_field",
          eim: {
            field_key: "policy-witness_email",
            primitive_type: "EIM::String",
            pipeline_association_label: "Policy"
          }
        },
        {
          id: "life_event-record_sync_fragment",
          type: "fragment_inclusion",
          fragment_name: "local-fragments/life_event_record_sync",
          fragment_params: {}
        }
      ],
      submit: true,
      should_compile: role_key === "state"
    }
  ].filter(({ should_compile }) => should_compile || should_compile === undefined);

  removeShouldCompile(pages);
  return pages;
};
