/**
 * The Life Event questions, chosen by key: the event itself (marital status, dates, spouse or partner,
 * legal name change, household, clearing the spouse link on separation or divorce) or the policy review (policy number, Quebec law, joint owner,
 * beneficiary change and irrevocable beneficiaries), plus the other life events (child, move, leaving Canada,
 * death of a beneficiary). Reads the launch form through context.
 *
 * fragment_params:
 *
 * @param {Boolean} has_eim
 * @param {Boolean} required
 * @param {String} eim_prefix - prefix of eim field keys for the client i.e. investor
 * @param {String} pipeline - the client's pipeline association i.e. Investor 1
 * @param {String} key - event or policy
 */
import { applyDisplayIf } from "fragment-utils/applyDisplayIf/index.js";
import { hasEim } from "fragment-utils/hasEim/index.js";
import { removeShouldCompile } from "fragment-utils/removeShouldCompile/index.js";

export default ({ fragment_params, display_if }) => {
  const { required, has_eim, key = "" } = fragment_params;

  let fields = [
    {
      id: "life_event-marriage_heading",
      type: "form_paragraph",
      value: "Marriage or common-law relationship",
      style: "background: #D5E8F9; padding: 8px; border-radius: 4px; border-left: 3px solid #2D8DE2; margin-bottom: 12px; display: inline-block; font-weight: bold; font-size: 14px;",
      display_if: {
        "context.life_event.marriage": "marriage"
      },
      should_compile: key === "event"
    },
    {
      id: "life_event-separation_heading",
      type: "form_paragraph",
      value: "Separation or divorce",
      style: "background: #D5E8F9; padding: 8px; border-radius: 4px; border-left: 3px solid #2D8DE2; margin-bottom: 12px; display: inline-block; font-weight: bold; font-size: 14px;",
      display_if: {
        "context.life_event.separation_divorce": "separation_divorce"
      },
      should_compile: key === "event"
    },
    {
      id: "life_event-death_heading",
      type: "form_paragraph",
      value: "Death of a spouse or partner",
      style: "background: #D5E8F9; padding: 8px; border-radius: 4px; border-left: 3px solid #2D8DE2; margin-bottom: 12px; display: inline-block; font-weight: bold; font-size: 14px;",
      display_if: {
        "context.life_event.spouse_death": "spouse_death"
      },
      should_compile: key === "event"
    },
    {
      id: "life_event-death_paragraph",
      type: "form_paragraph",
      value: "We’re sorry for your loss. This update records the change in marital status and lets you review your beneficiaries. A death claim is made separately.",
      display_if: {
        "context.life_event.spouse_death": "spouse_death"
      },
      should_compile: key === "event"
    },
    {
      id: "investor_1-new_marital_status",
      type: "radio_group",
      title: "New marital status",
      options: [
        {
          value: "married",
          label: "Married",
          display_if: {
            "context.life_event.marriage": "marriage"
          }
        },
        {
          value: "common_law",
          label: "Common-law",
          display_if: {
            "context.life_event.marriage": "marriage"
          }
        },
        {
          value: "separated",
          label: "Separated",
          display_if: {
            $and: [
              {
                "context.life_event.separation_divorce": "separation_divorce"
              },
              {
                "context.investor_1-current_marital_status": {
                  $ne: "separated"
                }
              }
            ]
          }
        },
        {
          value: "divorced",
          label: "Divorced",
          display_if: {
            "context.life_event.separation_divorce": "separation_divorce"
          }
        },
        {
          value: "widowed",
          label: "Widow or widower",
          display_if: {
            "context.life_event.spouse_death": "spouse_death"
          }
        }
      ],
      required: required,
      errors: {
        field_required: "Required"
      },
      display_if: {
        $or: [
          {
            "context.life_event.marriage": "marriage"
          },
          {
            "context.life_event.separation_divorce": "separation_divorce"
          },
          {
            "context.life_event.spouse_death": "spouse_death"
          }
        ]
      },
      eim: hasEim("marital_status", fragment_params),
      should_compile: key === "event"
    },
    {
      id: "life_event-marriage_date",
      type: "date_field",
      label: "Date of the marriage, or the date the common-law relationship began",
      required: required,
      errors: {
        invalid_value: "Enter a valid date",
        field_required: "Required"
      },
      display_if: {
        "context.life_event.marriage": "marriage"
      },
      eim: hasEim("marital_status_effective_date", fragment_params),
      should_compile: key === "event"
    },
    {
      id: "life_event-separation_date",
      type: "date_field",
      label: "Date of the separation or divorce",
      required: required,
      errors: {
        invalid_value: "Enter a valid date",
        field_required: "Required"
      },
      display_if: {
        "context.life_event.separation_divorce": "separation_divorce"
      },
      eim: hasEim("marital_status_effective_date", fragment_params),
      should_compile: key === "event"
    },
    {
      id: "life_event-death_date",
      type: "date_field",
      label: "Date of death",
      required: required,
      errors: {
        invalid_value: "Enter a valid date",
        field_required: "Required"
      },
      display_if: {
        "context.life_event.spouse_death": "spouse_death"
      },
      eim: hasEim("marital_status_effective_date", fragment_params),
      should_compile: key === "event"
    },
    {
      id: "spouse-heading",
      type: "form_paragraph",
      value: "Spouse or partner",
      style: "background: #D5E8F9; padding: 8px; border-radius: 4px; border-left: 3px solid #2D8DE2; margin-bottom: 12px; display: inline-block; font-weight: bold; font-size: 14px;",
      display_if: {
        $or: [
          {
            "context.life_event.marriage": "marriage"
          },
          {
            "context.life_event.separation_divorce": "separation_divorce"
          },
          {
            "context.life_event.spouse_death": "spouse_death"
          }
        ]
      },
      should_compile: key === "event"
    },
    {
      id: "spouse-record_note",
      type: "form_note",
      value: "These details come from the spouse or partner’s Investor record picked at launch.",
      display_if: {
        $and: [
          {
            $or: [
              {
                "context.life_event.marriage": "marriage"
              },
              {
                "context.life_event.separation_divorce": "separation_divorce"
              },
              {
                "context.life_event.spouse_death": "spouse_death"
              }
            ]
          },
          {
            "context.spouse-investor_id_sync": {
              $truthy: true
            }
          }
        ]
      },
      should_compile: key === "event"
    },
    {
      id: "spouse-name",
      type: "name_field",
      title: "Name",
      label: {
        first_name: "First name",
        last_name: "Last name"
      },
      required: required,
      errors: {
        first_name_required: "Required",
        last_name_required: "Required",
        field_required: "Required"
      },
      display_if: {
        $or: [
          {
            "context.life_event.marriage": "marriage"
          },
          {
            "context.life_event.separation_divorce": "separation_divorce"
          },
          {
            "context.life_event.spouse_death": "spouse_death"
          }
        ]
      },
      binding: [{ condition: { "context.spouse-investor_id_sync": { $truthy: true } }, copy_value: "context.spouse-record_name" }],
      editable: false,
      should_compile: key === "event"
    },
    {
      id: "spouse-birthdate",
      type: "date_field",
      label: "Date of birth",
      validation: {
        age_gte: 0
      },
      required: required,
      errors: {
        invalid_value: "Enter a valid date",
        field_required: "Required"
      },
      display_if: {
        $or: [
          {
            "context.life_event.marriage": "marriage"
          },
          {
            "context.life_event.separation_divorce": "separation_divorce"
          },
          {
            "context.life_event.spouse_death": "spouse_death"
          }
        ]
      },
      binding: [{ condition: { "context.spouse-investor_id_sync": { $truthy: true } }, copy_value: "context.spouse-record_birthdate" }],
      editable: false,
      should_compile: key === "event"
    },
    {
      id: "spouse-new_marital_status",
      type: "radio_group",
      title: "Spouse or partner’s new marital status (saved to their record)",
      options: [
        {
          value: "married",
          label: "Married"
        },
        {
          value: "common_law",
          label: "Common-law"
        },
        {
          value: "separated",
          label: "Separated"
        },
        {
          value: "divorced",
          label: "Divorced"
        },
        {
          value: "widowed",
          label: "Widow or widower"
        }
      ],
      display_if: {
        $and: [
          {
            "context.life_event.marriage": "marriage"
          },
          {
            "context.spouse-investor_id_sync": {
              $truthy: true
            }
          }
        ]
      },
      binding: [{ copy_value: "investor_1-new_marital_status" }],
      editable: false,
      eim: has_eim ? {
        field_key: "investor-marital_status",
        pipeline_association_label: "Spouse"
      } : undefined,
      should_compile: key === "event"
    },
    {
      id: "spouse-new_marital_status_related",
      type: "radio_group",
      title: "Spouse or partner’s new marital status (saved to their record)",
      options: [
        {
          value: "married",
          label: "Married"
        },
        {
          value: "common_law",
          label: "Common-law"
        },
        {
          value: "separated",
          label: "Separated"
        },
        {
          value: "divorced",
          label: "Divorced"
        },
        {
          value: "widowed",
          label: "Widow or widower"
        }
      ],
      display_if: {
        $and: [
          {
            "context.life_event.separation_divorce": "separation_divorce"
          },
          {
            "context.spouse-investor_id_sync": {
              $truthy: true
            }
          }
        ]
      },
      binding: [{ copy_value: "investor_1-new_marital_status" }],
      editable: false,
      eim: has_eim ? {
        field_key: "investor-marital_status",
        pipeline_association_label: "Investor 1",
        relationship: {
          name: "Spouse",
          position: 0
        }
      } : undefined,
      should_compile: key === "event"
    },
    {
      id: "investor_1-spouse_link_clear_ifl",
      type: "iframe_loader",
      src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
      height: "0px",
      input_mapping: {},
      meta_data: {
        onRegistered: "return {code: 'N/A'};",
        onUpdated: "return {code: 'N/A'};"
      },
      display_if: {
        "context.life_event.separation_divorce": "separation_divorce"
      },
      eim: has_eim ? {
        pipeline_association_label: "Investor 1",
        field_keys: {
          code: {
            field_key: "investor-spouse_investor_id",
            primitive_type: "EIM::String"
          }
        }
      } : undefined,
      should_compile: key === "event"
    },
    {
      id: "spouse-spouse_link_clear_ifl",
      type: "iframe_loader",
      src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
      height: "0px",
      input_mapping: {},
      meta_data: {
        onRegistered: "return {code: 'N/A'};",
        onUpdated: "return {code: 'N/A'};"
      },
      display_if: {
        $and: [
          {
            "context.life_event.separation_divorce": "separation_divorce"
          },
          {
            "context.spouse-investor_id_sync": {
              $truthy: true
            }
          }
        ]
      },
      eim: has_eim ? {
        pipeline_association_label: "Investor 1",
        relationship: {
          name: "Spouse",
          position: 0
        },
        field_keys: {
          code: {
            field_key: "investor-spouse_investor_id",
            primitive_type: "EIM::String"
          }
        }
      } : undefined,
      should_compile: key === "event"
    },
    {
      id: "life_event-remove_spouse_from_household",
      type: "radio_group",
      title: "Remove the former spouse or partner from the client’s household?",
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
      display_if: {
        $and: [
          {
            "context.life_event.separation_divorce": "separation_divorce"
          },
          {
            "context.household-household_id_sync": {
              $truthy: true
            }
          },
          {
            "context.spouse-investor_id_sync": {
              $truthy: true
            }
          }
        ]
      },
      should_compile: key === "event"
    },
    {
      id: "household-remove_spouse_ifl",
      type: "iframe_loader",
      src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
      height: "0px",
      input_mapping: {
        existing: "context.household-related_investor_ids_sync",
        spouse_id: "context.spouse-investor_id_sync"
      },
      meta_data: {
        onRegistered: "inputData = inputData || {}; var ex = inputData.existing; var list = Array.isArray(ex) ? ex.filter(function (x) { return !!x; }).map(String) : (ex ? [String(ex)] : []); var sp = inputData.spouse_id ? String(inputData.spouse_id) : ''; return {list: list.filter(function (x) { return x !== sp; })};",
        onUpdated: "inputData = inputData || {}; var ex = inputData.existing; var list = Array.isArray(ex) ? ex.filter(function (x) { return !!x; }).map(String) : (ex ? [String(ex)] : []); var sp = inputData.spouse_id ? String(inputData.spouse_id) : ''; return {list: list.filter(function (x) { return x !== sp; })};"
      },
      display_if: {
        $and: [
          {
            "context.life_event.separation_divorce": "separation_divorce"
          },
          {
            "life_event-remove_spouse_from_household": "yes"
          }
        ]
      },
      eim: has_eim ? {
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
      } : undefined,
      should_compile: key === "event"
    },
    {
      id: "life_event-name_heading",
      type: "form_paragraph",
      value: "Legal name",
      style: "background: #D5E8F9; padding: 8px; border-radius: 4px; border-left: 3px solid #2D8DE2; margin-bottom: 12px; display: inline-block; font-weight: bold; font-size: 14px;",
      display_if: {
        "context.life_event.name_change": "name_change"
      },
      should_compile: key === "event"
    },
    {
      id: "investor_1-name_on_file",
      type: "form_paragraph",
      value: "Name on file: {context.investor_1-record_name.first_name} {context.investor_1-record_name.last_name}",
      display_if: {
        "context.life_event.name_change": "name_change"
      },
      should_compile: key === "event"
    },
    {
      id: "investor_1-new_name",
      type: "name_field",
      title: "New legal name",
      label: {
        first_name: "First name",
        last_name: "Last name"
      },
      required: required,
      errors: {
        first_name_required: "Required",
        last_name_required: "Required",
        field_required: "Required"
      },
      display_if: {
        "context.life_event.name_change": "name_change"
      },
      eim: hasEim("name", fragment_params),
      should_compile: key === "event"
    },
    {
      id: "investor_1-new_middle_name",
      type: "free_text_field",
      label: "New middle name (if any)",
      required: false,
      display_if: {
        "context.life_event.name_change": "name_change"
      },
      eim: hasEim("middle_name", fragment_params),
      should_compile: key === "event"
    },
    {
      id: "life_event-name_change_date",
      type: "date_field",
      label: "Date the name change took effect",
      required: required,
      errors: {
        invalid_value: "Enter a valid date",
        field_required: "Required"
      },
      display_if: {
        "context.life_event.name_change": "name_change"
      },
      should_compile: key === "event"
    },
    {
      id: "life_event-name_change_reason",
      type: "free_text_field",
      label: "Reason for the name change",
      required: required,
      errors: {
        field_required: "Required"
      },
      display_if: {
        "context.life_event.name_change": "name_change"
      },
      should_compile: key === "event"
    },
    {
      id: "life_event-name_change_proof_note",
      type: "form_note",
      value: "Canada Life may ask for proof of the name change, such as a marriage certificate or a change of name certificate.",
      display_if: {
        "context.life_event.name_change": "name_change"
      },
      should_compile: key === "event"
    },
    {
      id: "life_event-child_heading",
      type: "form_paragraph",
      value: "Birth or adoption of a child",
      style: "background: #D5E8F9; padding: 8px; border-radius: 4px; border-left: 3px solid #2D8DE2; margin-bottom: 12px; display: inline-block; font-weight: bold; font-size: 14px;",
      display_if: {
        "context.life_event.birth_adoption": "birth_adoption"
      },
      should_compile: key === "event"
    },
    {
      id: "investor_1-new_child_relationship",
      type: "radio_group",
      title: "Is this a birth or an adoption?",
      options: [
        {
          value: "birth",
          label: "Birth"
        },
        {
          value: "adoption",
          label: "Adoption"
        }
      ],
      required: required,
      errors: {
        field_required: "Required"
      },
      display_if: {
        "context.life_event.birth_adoption": "birth_adoption"
      },
      eim: hasEim("new_child_relationship", fragment_params),
      should_compile: key === "event"
    },
    {
      id: "investor_1-new_child_name",
      type: "name_field",
      title: "Child’s name",
      label: {
        first_name: "First name",
        last_name: "Last name"
      },
      required: required,
      errors: {
        first_name_required: "Required",
        last_name_required: "Required",
        field_required: "Required"
      },
      display_if: {
        "context.life_event.birth_adoption": "birth_adoption"
      },
      eim: hasEim("new_child_name", fragment_params),
      should_compile: key === "event"
    },
    {
      id: "investor_1-new_child_birthdate",
      type: "date_field",
      label: "Child’s date of birth",
      required: required,
      errors: {
        invalid_value: "Enter a valid date",
        field_required: "Required"
      },
      display_if: {
        "context.life_event.birth_adoption": "birth_adoption"
      },
      eim: hasEim("new_child_birthdate", fragment_params),
      should_compile: key === "event"
    },
    {
      id: "life_event-adoption_date",
      type: "date_field",
      label: "Date the adoption took effect",
      required: required,
      errors: {
        invalid_value: "Enter a valid date",
        field_required: "Required"
      },
      display_if: {
        $and: [
          {
            "context.life_event.birth_adoption": "birth_adoption"
          },
          {
            "investor_1-new_child_relationship": "adoption"
          }
        ]
      },
      should_compile: key === "event"
    },
    {
      id: "life_event-child_rider_note",
      type: "form_note",
      value: "If the policy has a child term rider, adding this child to it is a separate request to Canada Life. You can also name the child as a beneficiary on the Beneficiaries page.",
      display_if: {
        "context.life_event.birth_adoption": "birth_adoption"
      },
      should_compile: key === "event"
    },
    {
      id: "life_event-move_heading",
      type: "form_paragraph",
      value: "New address",
      style: "background: #D5E8F9; padding: 8px; border-radius: 4px; border-left: 3px solid #2D8DE2; margin-bottom: 12px; display: inline-block; font-weight: bold; font-size: 14px;",
      display_if: {
        "context.life_event.move": "move"
      },
      should_compile: key === "event"
    },
    {
      id: "investor_1-address_effective_date",
      type: "date_field",
      label: "Date of the move",
      required: required,
      errors: {
        invalid_value: "Enter a valid date",
        field_required: "Required"
      },
      display_if: {
        "context.life_event.move": "move"
      },
      eim: hasEim("address_effective_date", fragment_params),
      should_compile: key === "event"
    },
    {
      id: "life_event-move_note",
      type: "form_note",
      value: "Enter the new address on the next page.",
      display_if: {
        "context.life_event.move": "move"
      },
      should_compile: key === "event"
    },
    {
      id: "life_event-leaving_canada_heading",
      type: "form_paragraph",
      value: "Moving outside Canada",
      style: "background: #D5E8F9; padding: 8px; border-radius: 4px; border-left: 3px solid #2D8DE2; margin-bottom: 12px; display: inline-block; font-weight: bold; font-size: 14px;",
      display_if: {
        "context.life_event.leaving_canada": "leaving_canada"
      },
      should_compile: key === "event"
    },
    {
      id: "investor_1-departure_date",
      type: "date_field",
      label: "Date the client leaves (or left) Canada",
      required: required,
      errors: {
        invalid_value: "Enter a valid date",
        field_required: "Required"
      },
      display_if: {
        "context.life_event.leaving_canada": "leaving_canada"
      },
      eim: hasEim("departure_date", fragment_params),
      should_compile: key === "event"
    },
    {
      id: "life_event-leaving_canada_note",
      type: "form_note",
      value: "Enter the new address on the next page, then the client’s tax residency.",
      display_if: {
        "context.life_event.leaving_canada": "leaving_canada"
      },
      should_compile: key === "event"
    },
    {
      id: "life_event-employment_note",
      type: "form_note",
      value: "Update the client’s work and income on the Employment page.",
      display_if: {
        "context.life_event.employment_change": "employment_change"
      },
      should_compile: key === "event"
    },
    {
      id: "life_event-beneficiary_death_heading",
      type: "form_paragraph",
      value: "Death of a beneficiary",
      style: "background: #D5E8F9; padding: 8px; border-radius: 4px; border-left: 3px solid #2D8DE2; margin-bottom: 12px; display: inline-block; font-weight: bold; font-size: 14px;",
      display_if: {
        "context.life_event.beneficiary_death": "beneficiary_death"
      },
      should_compile: key === "event"
    },
    {
      id: "life_event-deceased_beneficiary_name",
      type: "name_field",
      title: "Name of the beneficiary who died",
      label: {
        first_name: "First name",
        last_name: "Last name"
      },
      required: required,
      errors: {
        first_name_required: "Required",
        last_name_required: "Required",
        field_required: "Required"
      },
      display_if: {
        "context.life_event.beneficiary_death": "beneficiary_death"
      },
      should_compile: key === "event"
    },
    {
      id: "life_event-deceased_beneficiary_death_date",
      type: "date_field",
      label: "Date of death",
      required: required,
      errors: {
        invalid_value: "Enter a valid date",
        field_required: "Required"
      },
      display_if: {
        "context.life_event.beneficiary_death": "beneficiary_death"
      },
      should_compile: key === "event"
    },
    {
      id: "life_event-beneficiary_death_note",
      type: "form_note",
      value: "The beneficiaries are updated later in this workflow, so the share of the beneficiary who died is redesignated. Canada Life may ask for a death certificate.",
      display_if: {
        "context.life_event.beneficiary_death": "beneficiary_death"
      },
      should_compile: key === "event"
    },
    {
      id: "life_event-contact_change",
      type: "radio_group",
      title: "Has the client’s address, phone number or email changed?",
      display_if: {
        $and: [
          {
            "context.life_event.move": {
              $ne: "move"
            }
          },
          {
            "context.life_event.leaving_canada": {
              $ne: "leaving_canada"
            }
          }
        ]
      },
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
      should_compile: key === "event"
    },
    {
      id: "policy-policy_number",
      type: "free_text_field",
      label: "Canada Life policy number",
      required: required,
      errors: {
        field_required: "Required"
      },
      eim: has_eim ? {
        field_key: "policy-policy_number",
        pipeline_association_label: "Policy"
      } : undefined,
      should_compile: key === "policy"
    },
    {
      id: "life_event-quebec_law",
      type: "radio_group",
      title: "Is this policy governed by Quebec law?",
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
      should_compile: key === "policy"
    },
    {
      id: "life_event-quebec_marriage_note",
      type: "form_note",
      value: "Quebec: if you name your married or civil union spouse as a beneficiary, the designation is irrevocable unless you check Revocable in the beneficiary section.",
      display_if: {
        $and: [
          {
            "context.life_event.marriage": "marriage"
          },
          {
            "life_event-quebec_law": "yes"
          }
        ]
      },
      should_compile: key === "policy"
    },
    {
      id: "life_event-quebec_divorce_note",
      type: "form_note",
      value: "Quebec: a divorce, or the annulment or dissolution of a civil union, cancels any designation of the former spouse as beneficiary or subrogated owner. A separation does not.",
      display_if: {
        $and: [
          {
            "context.life_event.separation_divorce": "separation_divorce"
          },
          {
            "life_event-quebec_law": "yes"
          }
        ]
      },
      should_compile: key === "policy"
    },
    {
      id: "life_event-review_roles_note",
      type: "form_note",
      value: "Check whether the spouse or partner is named on this policy as a beneficiary, contingent owner or joint owner, and update the beneficiaries below if needed.",
      display_if: {
        $or: [
          {
            "context.life_event.separation_divorce": "separation_divorce"
          },
          {
            "context.life_event.spouse_death": "spouse_death"
          }
        ]
      },
      should_compile: key === "policy"
    },
    {
      id: "policy-joint_owner",
      type: "radio_group",
      title: "Does this policy have a joint owner?",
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
      eim: has_eim ? {
        field_key: "policy-joint_owner",
        pipeline_association_label: "Policy"
      } : undefined,
      should_compile: key === "policy"
    },
    {
      id: "joint_owner-name",
      type: "name_field",
      title: "Joint owner’s name",
      label: {
        first_name: "First name",
        last_name: "Last name"
      },
      required: required,
      errors: {
        first_name_required: "Required",
        last_name_required: "Required",
        field_required: "Required"
      },
      display_if: {
        "policy-joint_owner": "yes"
      },
      eim: has_eim ? {
        field_key: "policy-owner_2_name",
        pipeline_association_label: "Policy"
      } : undefined,
      should_compile: key === "policy"
    },
    {
      id: "joint_owner-email",
      type: "free_text_field",
      label: "Joint owner’s email address (they sign if the beneficiaries change)",
      validation: "email",
      required: required,
      errors: {
        invalid_value: "Enter a valid value",
        field_required: "Required"
      },
      display_if: {
        "policy-joint_owner": "yes"
      },
      eim: has_eim ? {
        field_key: "policy-owner_2_email",
        pipeline_association_label: "Policy"
      } : undefined,
      should_compile: key === "policy"
    },
    {
      id: "policy-investor_1_signs_as_owner",
      type: "data_injector",
      value: "yes",
      should_compile: key === "policy"
    },
    {
      id: "policy-joint_owner_signs_as_owner",
      type: "data_injector",
      value: "yes",
      display_if: {
        "policy-joint_owner": "yes"
      },
      should_compile: key === "policy"
    },
    {
      id: "life_event-ownership_note",
      type: "form_note",
      value: "Changing or removing an owner needs a separate transfer of ownership request. It isn’t part of this update.",
      display_if: {
        $and: [
          {
            $or: [
              {
                "context.life_event.separation_divorce": "separation_divorce"
              },
              {
                "context.life_event.spouse_death": "spouse_death"
              }
            ]
          },
          {
            "policy-joint_owner": "yes"
          }
        ]
      },
      should_compile: key === "policy"
    },
    {
      id: "life_event-beneficiary_death_change_note",
      type: "form_note",
      value: "A beneficiary has died, so the beneficiaries are updated on the next page.",
      display_if: {
        "context.life_event.beneficiary_death": "beneficiary_death"
      },
      should_compile: key === "policy"
    },
    {
      id: "life_event-beneficiary_change",
      type: "radio_group",
      title: "Do you want to change the beneficiaries on this policy?",
      display_if: {
        $and: [
          {
            "context.life_event.beneficiary_death": {
              $ne: "beneficiary_death"
            }
          },
          {
            "context.life_event.beneficiary_change": {
              $ne: "beneficiary_change"
            }
          }
        ]
      },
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
      should_compile: key === "policy"
    },
    {
      id: "life_event-irrevocable_paragraph",
      type: "form_paragraph",
      value: "An irrevocable beneficiary must consent to any change that affects their designation. In Quebec, a married or civil union spouse named as beneficiary is irrevocable unless the designation was made revocable.",
      display_if: {
        $or: [
          {
            "life_event-beneficiary_change": "yes"
          },
          {
            "context.life_event.beneficiary_death": "beneficiary_death"
          },
          {
            "context.life_event.beneficiary_change": "beneficiary_change"
          }
        ]
      },
      should_compile: key === "policy"
    },
    {
      id: "life_event-irrevocable_beneficiary",
      type: "radio_group",
      title: "Is any current beneficiary named irrevocably?",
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
      display_if: {
        $or: [
          {
            "life_event-beneficiary_change": "yes"
          },
          {
            "context.life_event.beneficiary_death": "beneficiary_death"
          },
          {
            "context.life_event.beneficiary_change": "beneficiary_change"
          }
        ]
      },
      should_compile: key === "policy"
    },
    {
      id: "life_event-irrevocable_consent_note",
      type: "form_note",
      value: "Canada Life needs the irrevocable beneficiary’s written consent before it can process this change. Collect it outside this workflow and send it with the signed update.",
      display_if: {
        $and: [
          {
            $or: [
              {
                "life_event-beneficiary_change": "yes"
              },
              {
                "context.life_event.beneficiary_death": "beneficiary_death"
              },
              {
                "context.life_event.beneficiary_change": "beneficiary_change"
              }
            ]
          },
          {
            "life_event-irrevocable_beneficiary": "yes"
          }
        ]
      },
      should_compile: key === "policy"
    }
  ].filter(({ should_compile }) => should_compile || should_compile === undefined);

  removeShouldCompile(fields);
  return applyDisplayIf(fields, display_if);
};
