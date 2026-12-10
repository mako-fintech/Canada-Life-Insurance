/**
 * The launch form: pathway, advisor, coverage, second person, Investor selections.
 *
 * fragment_params:
 *
 * @param {String} role_key - state
 */
import { removeShouldCompile } from "fragment-utils/removeShouldCompile/index.js";

export default ({ fragment_params }) => {
  const { role_key } = fragment_params;
  const is_client = role_key === "investor_1" || role_key === "investor_2";

  let pages = [
    {
      id: "launch_page",
      type: "page",
      title: "Canada Life",
      subtitle: "Launch an application",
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
          id: "household",
          type: "fpa_field",
          label: "Household",
          entity_type: "CustomEntityInstance",
          entity_label: "Household",
          headers: [
            {
              id: "entity_name",
              label: "Household"
            },
            {
              id: "household_id",
              label: "Household ID"
            }
          ],
          eager_loading: true
        },
        {
          id: "investor_1",
          type: "fpa_field",
          label: "Investor A (the first person to be insured)",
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
          id: "workflow_pathway",
          type: "radio_group",
          title: "Pathway",
          options: [
            {
              value: "new_client_onboarding",
              label: "New Client Onboarding"
            }
          ],
          default: [{ value: "new_client_onboarding" }],
          pre_fill_required: true,
          required: true,
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "advisor_or_client_driven",
          type: "data_injector",
          value: "advisor_led"
        },
        {
          id: "coverage",
          type: "checkbox_group",
          title: "What coverage is being applied for?",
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
          eim: {
            field_key: "policy-type",
            pipeline_association_label: "Policy"
          },
          pre_fill_required: true,
          required: true,
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "second_insured",
          type: "radio_group",
          title: "Is there a second person to be insured?",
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
          pre_fill_required: true,
          required: true,
          display_if: {
            "coverage.life": "life"
          },
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "investor_2",
          type: "fpa_field",
          label: "Investor 2",
          entity_type: "Investor",
          entity_label: "Investor 2",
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
          required_if: {
            second_insured: "yes"
          },
          display_if: {
            second_insured: "yes"
          },
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "policy-plan_type",
          type: "radio_group",
          title: "What type of life insurance policy is being applied for?",
          options: [
            {
              value: "term",
              label: "Term life insurance"
            },
            {
              value: "participating",
              label: "Participating life insurance"
            },
            {
              value: "universal_life",
              label: "Universal life insurance"
            },
            {
              value: "my_par_gift",
              label: "My Par Gift (participating life insurance with a charitable gift)"
            }
          ],
          eim: {
            field_key: "policy-plan_type",
            pipeline_association_label: "Policy"
          },
          required_if: {
            "coverage.life": "life"
          },
          display_if: {
            "coverage.life": "life"
          },
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "mpg_ci_note",
          type: "form_note",
          value: "Critical illness insurance uses application 17-8908, which can’t be used for My Par Gift. Choose another plan type, or remove critical illness insurance.",
          display_if: {
            $and: [
              {
                "coverage.critical_illness": "critical_illness"
              },
              {
                "policy-plan_type": "my_par_gift"
              }
            ]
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
          id: "investor_1-investor_id_sync",
          type: "eim_sync_field",
          eim: {
            field_key: "investor_id",
            primitive_type: "EIM::String",
            pipeline_association_label: "Investor 1"
          }
        },
        {
          id: "investor_1-related_policy_ids_sync",
          type: "eim_sync_field",
          eim: {
            field_key: "related_policy_ids",
            primitive_type: "EIM::StringArray",
            pipeline_association_label: "Investor 1"
          }
        },
        {
          id: "household-household_id_sync",
          type: "eim_sync_field",
          eim: {
            field_key: "household_id",
            primitive_type: "EIM::String",
            pipeline_association_label: "Household"
          }
        },
        {
          id: "household-related_investor_ids_sync",
          type: "eim_sync_field",
          eim: {
            field_key: "related_investor_ids",
            primitive_type: "EIM::StringArray",
            pipeline_association_label: "Household"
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
          id: "investor_2-investor_id_sync",
          type: "eim_sync_field",
          eim: {
            field_key: "investor_id",
            primitive_type: "EIM::String",
            pipeline_association_label: "Investor 2"
          }
        },
        {
          id: "investor_2-related_policy_ids_sync",
          type: "eim_sync_field",
          eim: {
            field_key: "related_policy_ids",
            primitive_type: "EIM::StringArray",
            pipeline_association_label: "Investor 2"
          }
        },
        {
          id: "investor_2-record_name",
          type: "multi_eim_sync_field",
          eim: {
            pipeline_association_label: "Investor 2",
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
          id: "investor_2-record_birthdate",
          type: "eim_sync_field",
          eim: {
            field_key: "investor-birthdate",
            primitive_type: "EIM::Date",
            pipeline_association_label: "Investor 2"
          }
        },
        {
          id: "investor_2-record_email",
          type: "eim_sync_field",
          eim: {
            field_key: "investor-email",
            primitive_type: "EIM::String",
            pipeline_association_label: "Investor 2"
          }
        },
        {
          id: "investor_2-record_check",
          type: "iframe_loader",
          src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
          height: "0px",
          input_mapping: {
            second: "second_insured",
            investor_2_id: "investor_2-investor_id_sync"
          },
          meta_data: {
            onRegistered: "inputData = inputData || {}; var yes = inputData.second === 'yes'; var id = inputData.investor_2_id; if (yes) { return id ? true : false; } return id ? false : true;",
            onUpdated: "inputData = inputData || {}; var yes = inputData.second === 'yes'; var id = inputData.investor_2_id; if (yes) { return id ? true : false; } return id ? false : true;"
          },
          required: true,
          errors: {
            field_required: "Pick Investor 2 (with an Investor ID) when there is a second person to be insured, and only then."
          }
        },
        {
          id: "investor_2-related_policy_ids_ifl",
          type: "iframe_loader",
          src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
          height: "0px",
          input_mapping: {
            new_id: "policy_id_generator.code",
            existing: "investor_2-related_policy_ids_sync"
          },
          meta_data: {
            onRegistered: "inputData = inputData || {}; var add = inputData.new_id; var ex = inputData.existing; if (!add) { return null; } var list = Array.isArray(ex) ? ex.filter(function (x) { return !!x; }).map(String) : (ex ? [String(ex)] : []); if (list.indexOf(String(add)) === -1) { list.push(String(add)); } return {list: list};",
            onUpdated: "inputData = inputData || {}; var add = inputData.new_id; var ex = inputData.existing; if (!add) { return null; } var list = Array.isArray(ex) ? ex.filter(function (x) { return !!x; }).map(String) : (ex ? [String(ex)] : []); if (list.indexOf(String(add)) === -1) { list.push(String(add)); } return {list: list};"
          },
          required: true,
          errors: {
            field_required: "Could not add the policy to Investor 2's policies"
          },
          display_if: {
            "investor_2-investor_id_sync": {
              $truthy: true
            }
          },
          eim: {
            pipeline_association_label: "Investor 2",
            field_keys: {
              list: {
                field_key: "related_policy_ids",
                primitive_type: "EIM::StringArray"
              }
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
            field_required: "The client picked as Investor 1 has no Investor ID. Create the client with the Investor creation form, then pick them again."
          }
        },
        {
          id: "policy_id_generator",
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
            field_required: "Policy ID generation error"
          },
          eim: {
            pipeline_association_label: "Policy",
            field_keys: {
              code: {
                field_key: "policy_id",
                primitive_type: "EIM::String"
              }
            }
          }
        },
        {
          id: "investor_1-related_policy_ids_ifl",
          type: "iframe_loader",
          src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
          height: "0px",
          input_mapping: {
            new_id: "policy_id_generator.code",
            existing: "investor_1-related_policy_ids_sync"
          },
          meta_data: {
            onRegistered: "inputData = inputData || {}; var add = inputData.new_id; var ex = inputData.existing; if (!add) { return null; } var list = Array.isArray(ex) ? ex.filter(function (x) { return !!x; }).map(String) : (ex ? [String(ex)] : []); if (list.indexOf(String(add)) === -1) { list.push(String(add)); } return {list: list};",
            onUpdated: "inputData = inputData || {}; var add = inputData.new_id; var ex = inputData.existing; if (!add) { return null; } var list = Array.isArray(ex) ? ex.filter(function (x) { return !!x; }).map(String) : (ex ? [String(ex)] : []); if (list.indexOf(String(add)) === -1) { list.push(String(add)); } return {list: list};"
          },
          required: true,
          errors: {
            field_required: "Could not add the policy to Investor 1's policies"
          },
          eim: {
            pipeline_association_label: "Investor 1",
            field_keys: {
              list: {
                field_key: "related_policy_ids",
                primitive_type: "EIM::StringArray"
              }
            }
          }
        },
        {
          id: "policy-related_investor_ids_ifl",
          type: "iframe_loader",
          src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
          height: "0px",
          input_mapping: {
            investor_1_id: "investor_1-investor_id_sync",
            investor_2_id: "investor_2-investor_id_sync"
          },
          meta_data: {
            onRegistered: "inputData = inputData || {}; var ids = [inputData.investor_1_id, inputData.investor_2_id].filter(function (x) { return !!x; }).map(String); if (!inputData.investor_1_id) { return null; } return {list: ids};",
            onUpdated: "inputData = inputData || {}; var ids = [inputData.investor_1_id, inputData.investor_2_id].filter(function (x) { return !!x; }).map(String); if (!inputData.investor_1_id) { return null; } return {list: ids};"
          },
          required: true,
          errors: {
            field_required: "Could not link Investor 1 to the policy"
          },
          eim: {
            pipeline_association_label: "Policy",
            field_keys: {
              list: {
                field_key: "related_investor_ids",
                primitive_type: "EIM::StringArray"
              }
            }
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
          id: "household-related_investor_ids_ifl",
          type: "iframe_loader",
          src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
          height: "0px",
          input_mapping: {
            new_id: "investor_1-investor_id_sync",
            existing: "household-related_investor_ids_sync",
            investor_2_id: "investor_2-investor_id_sync"
          },
          meta_data: {
            onRegistered: "inputData = inputData || {}; var ex = inputData.existing; var list = Array.isArray(ex) ? ex.filter(function (x) { return !!x; }).map(String) : (ex ? [String(ex)] : []); if (!inputData.new_id) { return null; } [inputData.new_id, inputData.investor_2_id].forEach(function (a) { if (a && list.indexOf(String(a)) === -1) { list.push(String(a)); } }); return {list: list};",
            onUpdated: "inputData = inputData || {}; var ex = inputData.existing; var list = Array.isArray(ex) ? ex.filter(function (x) { return !!x; }).map(String) : (ex ? [String(ex)] : []); if (!inputData.new_id) { return null; } [inputData.new_id, inputData.investor_2_id].forEach(function (a) { if (a && list.indexOf(String(a)) === -1) { list.push(String(a)); } }); return {list: list};"
          },
          required: true,
          errors: {
            field_required: "Could not add Investor 1 to the household"
          },
          display_if: {
            "household-household_id_sync": {
              $truthy: true
            }
          },
          eim: {
            pipeline_association_label: "Household",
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
            household_id: "household-household_id_sync"
          },
          meta_data: {
            onRegistered: "inputData = inputData || {}; var hh = inputData.household_id; if (!hh) { return null; } return {code: String(hh)};",
            onUpdated: "inputData = inputData || {}; var hh = inputData.household_id; if (!hh) { return null; } return {code: String(hh)};"
          },
          required: true,
          errors: {
            field_required: "Could not link the policy to the household"
          },
          display_if: {
            "household-household_id_sync": {
              $truthy: true
            }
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
        }
      ],
      submit: true
    }
  ].filter(({ should_compile }) => should_compile || should_compile === undefined);

  removeShouldCompile(pages);
  return pages;
};
