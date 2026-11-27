/**
 * One beneficiary list, chosen by key: primary, contingent, add, rider or ul_account.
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
      id: `${draft ? "draft-" : ""}policy-primary_beneficiaries`,
      type: "multi_sub_form",
      title: "Primary beneficiaries",
      max: 4,
      button_text: "Add a primary beneficiary",
      remove_text: "Remove",
      fields: [
        {
          id: "type",
          type: "radio_group",
          title: "Is this beneficiary a person or an entity?",
          options: [
            {
              value: "person",
              label: "A person"
            },
            {
              value: "entity",
              label: "An entity"
            }
          ],
          eim: has_eim ? {
            field_key: "policy-primary_beneficiaries_type",
            pipeline_association_label: "Policy"
          } : undefined,
          required: required,
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "name",
          type: "name_field",
          title: "Name",
          label: {
            first_name: "First name",
            last_name: "Last name"
          },
          eim: has_eim ? {
            field_key: "policy-primary_beneficiaries_name",
            pipeline_association_label: "Policy"
          } : undefined,
          required: required,
          display_if: {
            [`${draft ? "draft-" : ""}policy-primary_beneficiaries.$.type`]: "person"
          },
          errors: {
            first_name_required: "Required",
            last_name_required: "Required",
            field_required: "Required"
          }
        },
        {
          id: "middle_name",
          type: "free_text_field",
          label: "Middle name",
          eim: has_eim ? {
            field_key: "policy-primary_beneficiaries_middle_name",
            pipeline_association_label: "Policy"
          } : undefined,
          display_if: {
            [`${draft ? "draft-" : ""}policy-primary_beneficiaries.$.type`]: "person"
          }
        },
        {
          id: "entity_name",
          type: "free_text_field",
          label: "Full name of entity",
          eim: has_eim ? {
            field_key: "policy-primary_beneficiaries_entity_name",
            pipeline_association_label: "Policy"
          } : undefined,
          required: required,
          display_if: {
            [`${draft ? "draft-" : ""}policy-primary_beneficiaries.$.type`]: "entity"
          },
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "designation",
          type: "radio_group",
          title: "Designation",
          options: [
            {
              value: "revocable",
              label: "Revocable"
            },
            {
              value: "irrevocable",
              label: "Irrevocable"
            }
          ],
          eim: has_eim ? {
            field_key: "policy-primary_beneficiaries_designation",
            pipeline_association_label: "Policy"
          } : undefined,
          required: required,
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "birthdate",
          type: "date_field",
          label: "Date of birth",
          eim: has_eim ? {
            field_key: "policy-primary_beneficiaries_birthdate",
            pipeline_association_label: "Policy"
          } : undefined,
          required: required,
          display_if: {
            [`${draft ? "draft-" : ""}policy-primary_beneficiaries.$.type`]: "person"
          },
          errors: {
            invalid_value: "Enter a valid date",
            field_required: "Required"
          }
        },
        {
          id: "relationship",
          type: "free_text_field",
          label: "Relationship to the first insured person (in Quebec, relationship to the owner)",
          eim: has_eim ? {
            field_key: "policy-primary_beneficiaries_relationship",
            pipeline_association_label: "Policy"
          } : undefined,
          required: required,
          errors: {
            field_required: "Required"
          },
          max_length: 32
        },
        {
          id: "email",
          type: "free_text_field",
          label: "Email address (optional)",
          validation: "email",
          eim: has_eim ? {
            field_key: "policy-primary_beneficiaries_email",
            pipeline_association_label: "Policy"
          } : undefined,
          errors: {
            invalid_value: "Enter a valid value"
          }
        },
        {
          id: "percentage",
          type: "number_field",
          label: "% to be paid, leave blank if paid equally",
          min: 0,
          max: 100,
          eim: has_eim ? {
            field_key: "policy-primary_beneficiaries_percentage",
            pipeline_association_label: "Policy"
          } : undefined,
          errors: {
            invalid_value: "Enter a valid number"
          }
        }
      ],
      required: required,
      display_if: {
        [`${draft ? "draft-" : ""}policy-beneficiary_option`]: "named"
      },
      errors: {
        field_required: "Required",
        generic_error: "Check the rows above"
      },
      should_compile: key === "primary",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-primary_beneficiaries` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-primary_beneficiaries_pct_validator`,
      type: "iframe_loader",
      src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
      height: "0px",
      input_mapping: {
        rows: `${draft ? "draft-" : ""}policy-primary_beneficiaries`
      },
      meta_data: {
        onRegistered: "inputData = inputData || {}; var rows = inputData.rows; if (!Array.isArray(rows) || rows.length === 0) { return true; } var vals = rows.map(function (r) { return r && r.percentage !== undefined && r.percentage !== null && String(r.percentage).trim() !== '' ? parseFloat(String(r.percentage)) : null; }); var filled = vals.filter(function (v) { return v !== null; }); if (filled.length === 0) { return true; } if (filled.length !== vals.length) { return false; } var total = filled.reduce(function (a, b) { return a + b; }, 0); return Math.abs(total - 100) < 0.001;",
        onUpdated: "inputData = inputData || {}; var rows = inputData.rows; if (!Array.isArray(rows) || rows.length === 0) { return true; } var vals = rows.map(function (r) { return r && r.percentage !== undefined && r.percentage !== null && String(r.percentage).trim() !== '' ? parseFloat(String(r.percentage)) : null; }); var filled = vals.filter(function (v) { return v !== null; }); if (filled.length === 0) { return true; } if (filled.length !== vals.length) { return false; } var total = filled.reduce(function (a, b) { return a + b; }, 0); return Math.abs(total - 100) < 0.001;"
      },
      required: required,
      errors: {
        field_required: "Leave every percentage blank to pay the primary beneficiaries equally, or give one for each of them totalling 100%."
      },
      display_if: {
        [`${draft ? "draft-" : ""}policy-beneficiary_option`]: "named"
      },
      should_compile: key === "primary"
    },
    {
      id: `${draft ? "draft-" : ""}policy-contingent_beneficiaries`,
      type: "multi_sub_form",
      title: "Contingent beneficiaries",
      max: 3,
      button_text: "Add a contingent beneficiary",
      remove_text: "Remove",
      fields: [
        {
          id: "type",
          type: "radio_group",
          title: "Is this beneficiary a person or an entity?",
          options: [
            {
              value: "person",
              label: "A person"
            },
            {
              value: "entity",
              label: "An entity"
            }
          ],
          eim: has_eim ? {
            field_key: "policy-contingent_beneficiaries_type",
            pipeline_association_label: "Policy"
          } : undefined,
          required: required,
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "name",
          type: "name_field",
          title: "Name",
          label: {
            first_name: "First name",
            last_name: "Last name"
          },
          eim: has_eim ? {
            field_key: "policy-contingent_beneficiaries_name",
            pipeline_association_label: "Policy"
          } : undefined,
          required: required,
          display_if: {
            [`${draft ? "draft-" : ""}policy-contingent_beneficiaries.$.type`]: "person"
          },
          errors: {
            first_name_required: "Required",
            last_name_required: "Required",
            field_required: "Required"
          }
        },
        {
          id: "middle_name",
          type: "free_text_field",
          label: "Middle name",
          eim: has_eim ? {
            field_key: "policy-contingent_beneficiaries_middle_name",
            pipeline_association_label: "Policy"
          } : undefined,
          display_if: {
            [`${draft ? "draft-" : ""}policy-contingent_beneficiaries.$.type`]: "person"
          }
        },
        {
          id: "entity_name",
          type: "free_text_field",
          label: "Full name of entity",
          eim: has_eim ? {
            field_key: "policy-contingent_beneficiaries_entity_name",
            pipeline_association_label: "Policy"
          } : undefined,
          required: required,
          display_if: {
            [`${draft ? "draft-" : ""}policy-contingent_beneficiaries.$.type`]: "entity"
          },
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "birthdate",
          type: "date_field",
          label: "Date of birth",
          eim: has_eim ? {
            field_key: "policy-contingent_beneficiaries_birthdate",
            pipeline_association_label: "Policy"
          } : undefined,
          required: required,
          display_if: {
            [`${draft ? "draft-" : ""}policy-contingent_beneficiaries.$.type`]: "person"
          },
          errors: {
            invalid_value: "Enter a valid date",
            field_required: "Required"
          }
        },
        {
          id: "relationship",
          type: "free_text_field",
          label: "Relationship to the first insured person (in Quebec, relationship to the owner)",
          eim: has_eim ? {
            field_key: "policy-contingent_beneficiaries_relationship",
            pipeline_association_label: "Policy"
          } : undefined,
          required: required,
          errors: {
            field_required: "Required"
          },
          max_length: 49
        },
        {
          id: "email",
          type: "free_text_field",
          label: "Email address (optional)",
          validation: "email",
          eim: has_eim ? {
            field_key: "policy-contingent_beneficiaries_email",
            pipeline_association_label: "Policy"
          } : undefined,
          errors: {
            invalid_value: "Enter a valid value"
          }
        },
        {
          id: "percentage",
          type: "number_field",
          label: "% to be paid, leave blank if paid equally",
          min: 0,
          max: 100,
          eim: has_eim ? {
            field_key: "policy-contingent_beneficiaries_percentage",
            pipeline_association_label: "Policy"
          } : undefined,
          errors: {
            invalid_value: "Enter a valid number"
          }
        }
      ],
      required: required,
      display_if: {
        [`${draft ? "draft-" : ""}policy-contingent_option`]: "option_1"
      },
      errors: {
        field_required: "Required",
        generic_error: "Check the rows above"
      },
      should_compile: key === "contingent",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-contingent_beneficiaries` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-contingent_beneficiaries_pct_validator`,
      type: "iframe_loader",
      src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
      height: "0px",
      input_mapping: {
        rows: `${draft ? "draft-" : ""}policy-contingent_beneficiaries`
      },
      meta_data: {
        onRegistered: "inputData = inputData || {}; var rows = inputData.rows; if (!Array.isArray(rows) || rows.length === 0) { return true; } var vals = rows.map(function (r) { return r && r.percentage !== undefined && r.percentage !== null && String(r.percentage).trim() !== '' ? parseFloat(String(r.percentage)) : null; }); var filled = vals.filter(function (v) { return v !== null; }); if (filled.length === 0) { return true; } if (filled.length !== vals.length) { return false; } var total = filled.reduce(function (a, b) { return a + b; }, 0); return Math.abs(total - 100) < 0.001;",
        onUpdated: "inputData = inputData || {}; var rows = inputData.rows; if (!Array.isArray(rows) || rows.length === 0) { return true; } var vals = rows.map(function (r) { return r && r.percentage !== undefined && r.percentage !== null && String(r.percentage).trim() !== '' ? parseFloat(String(r.percentage)) : null; }); var filled = vals.filter(function (v) { return v !== null; }); if (filled.length === 0) { return true; } if (filled.length !== vals.length) { return false; } var total = filled.reduce(function (a, b) { return a + b; }, 0); return Math.abs(total - 100) < 0.001;"
      },
      required: required,
      errors: {
        field_required: "Leave every percentage blank to pay the contingent beneficiaries equally, or give one for each of them totalling 100%."
      },
      display_if: {
        [`${draft ? "draft-" : ""}policy-contingent_option`]: "option_1"
      },
      should_compile: key === "contingent"
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_add_heading`,
      type: "form_paragraph",
      value: "Beneficiaries for the accidental death and dismemberment rider under disability income insurance",
      style: "background: #D5E8F9; padding: 8px; border-radius: 4px; border-left: 3px solid #2D8DE2; margin-bottom: 12px; display: inline-block; font-weight: bold; font-size: 14px;",
      display_if: {
        $and: [
          {
            $and: [
              {
                "context.application_form": "17-8908"
              },
              {
                "context.coverage.disability": "disability"
              }
            ]
          },
          {
            [`${draft ? "draft-" : ""}policy-a8908_add_rider`]: "yes"
          }
        ]
      },
      should_compile: key === "add"
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_add_primary`,
      type: "multi_sub_form",
      title: "Primary beneficiaries (accidental death)",
      max: 4,
      button_text: "Add a primary beneficiary",
      remove_text: "Remove",
      fields: [
        {
          id: "type",
          type: "radio_group",
          title: "Is this beneficiary a person or an entity?",
          options: [
            {
              value: "person",
              label: "A person"
            },
            {
              value: "entity",
              label: "An entity"
            }
          ],
          eim: has_eim ? {
            field_key: "policy-a8908_add_primary_type",
            pipeline_association_label: "Policy"
          } : undefined,
          required: required,
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "name",
          type: "name_field",
          title: "Name",
          label: {
            first_name: "First name",
            last_name: "Last name"
          },
          eim: has_eim ? {
            field_key: "policy-a8908_add_primary_name",
            pipeline_association_label: "Policy"
          } : undefined,
          required: required,
          display_if: {
            [`${draft ? "draft-" : ""}policy-a8908_add_primary.$.type`]: "person"
          },
          errors: {
            first_name_required: "Required",
            last_name_required: "Required",
            field_required: "Required"
          }
        },
        {
          id: "middle_name",
          type: "free_text_field",
          label: "Middle name",
          eim: has_eim ? {
            field_key: "policy-a8908_add_primary_middle_name",
            pipeline_association_label: "Policy"
          } : undefined,
          display_if: {
            [`${draft ? "draft-" : ""}policy-a8908_add_primary.$.type`]: "person"
          }
        },
        {
          id: "entity_name",
          type: "free_text_field",
          label: "Full name of entity",
          eim: has_eim ? {
            field_key: "policy-a8908_add_primary_entity_name",
            pipeline_association_label: "Policy"
          } : undefined,
          required: required,
          display_if: {
            [`${draft ? "draft-" : ""}policy-a8908_add_primary.$.type`]: "entity"
          },
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "designation",
          type: "radio_group",
          title: "Designation",
          options: [
            {
              value: "revocable",
              label: "Revocable"
            },
            {
              value: "irrevocable",
              label: "Irrevocable"
            }
          ],
          eim: has_eim ? {
            field_key: "policy-a8908_add_primary_designation",
            pipeline_association_label: "Policy"
          } : undefined,
          required: required,
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "birthdate",
          type: "date_field",
          label: "Date of birth",
          eim: has_eim ? {
            field_key: "policy-a8908_add_primary_birthdate",
            pipeline_association_label: "Policy"
          } : undefined,
          required: required,
          display_if: {
            [`${draft ? "draft-" : ""}policy-a8908_add_primary.$.type`]: "person"
          },
          errors: {
            invalid_value: "Enter a valid date",
            field_required: "Required"
          }
        },
        {
          id: "relationship",
          type: "free_text_field",
          label: "Relationship to the first insured person (in Quebec, relationship to the owner)",
          eim: has_eim ? {
            field_key: "policy-a8908_add_primary_relationship",
            pipeline_association_label: "Policy"
          } : undefined,
          required: required,
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "email",
          type: "free_text_field",
          label: "Email address (optional)",
          validation: "email",
          eim: has_eim ? {
            field_key: "policy-a8908_add_primary_email",
            pipeline_association_label: "Policy"
          } : undefined,
          errors: {
            invalid_value: "Enter a valid value"
          }
        },
        {
          id: "percentage",
          type: "number_field",
          label: "% to be paid, leave blank if paid equally",
          min: 0,
          max: 100,
          eim: has_eim ? {
            field_key: "policy-a8908_add_primary_percentage",
            pipeline_association_label: "Policy"
          } : undefined,
          errors: {
            invalid_value: "Enter a valid number"
          }
        }
      ],
      required: required,
      display_if: {
        $and: [
          {
            $and: [
              {
                "context.application_form": "17-8908"
              },
              {
                "context.coverage.disability": "disability"
              }
            ]
          },
          {
            [`${draft ? "draft-" : ""}policy-a8908_add_rider`]: "yes"
          }
        ]
      },
      errors: {
        field_required: "Required",
        generic_error: "Check the rows above"
      },
      should_compile: key === "add",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-a8908_add_primary` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_add_primary_pct_validator`,
      type: "iframe_loader",
      src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
      height: "0px",
      input_mapping: {
        rows: `${draft ? "draft-" : ""}policy-a8908_add_primary`
      },
      meta_data: {
        onRegistered: "inputData = inputData || {}; var rows = inputData.rows; if (!Array.isArray(rows) || rows.length === 0) { return true; } var vals = rows.map(function (r) { return r && r.percentage !== undefined && r.percentage !== null && String(r.percentage).trim() !== '' ? parseFloat(String(r.percentage)) : null; }); var filled = vals.filter(function (v) { return v !== null; }); if (filled.length === 0) { return true; } if (filled.length !== vals.length) { return false; } var total = filled.reduce(function (a, b) { return a + b; }, 0); return Math.abs(total - 100) < 0.001;",
        onUpdated: "inputData = inputData || {}; var rows = inputData.rows; if (!Array.isArray(rows) || rows.length === 0) { return true; } var vals = rows.map(function (r) { return r && r.percentage !== undefined && r.percentage !== null && String(r.percentage).trim() !== '' ? parseFloat(String(r.percentage)) : null; }); var filled = vals.filter(function (v) { return v !== null; }); if (filled.length === 0) { return true; } if (filled.length !== vals.length) { return false; } var total = filled.reduce(function (a, b) { return a + b; }, 0); return Math.abs(total - 100) < 0.001;"
      },
      required: required,
      errors: {
        field_required: "Leave every percentage blank to pay the primary beneficiaries equally, or give one for each of them totalling 100%."
      },
      display_if: {
        $and: [
          {
            $and: [
              {
                "context.application_form": "17-8908"
              },
              {
                "context.coverage.disability": "disability"
              }
            ]
          },
          {
            [`${draft ? "draft-" : ""}policy-a8908_add_rider`]: "yes"
          }
        ]
      },
      should_compile: key === "add"
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_add_secondary`,
      type: "multi_sub_form",
      title: "Secondary beneficiaries (accidental death)",
      max: 4,
      button_text: "Add a secondary beneficiary",
      remove_text: "Remove",
      fields: [
        {
          id: "type",
          type: "radio_group",
          title: "Is this beneficiary a person or an entity?",
          options: [
            {
              value: "person",
              label: "A person"
            },
            {
              value: "entity",
              label: "An entity"
            }
          ],
          eim: has_eim ? {
            field_key: "policy-a8908_add_secondary_type",
            pipeline_association_label: "Policy"
          } : undefined,
          required: true,
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "name",
          type: "name_field",
          title: "Name",
          label: {
            first_name: "First name",
            last_name: "Last name"
          },
          eim: has_eim ? {
            field_key: "policy-a8908_add_secondary_name",
            pipeline_association_label: "Policy"
          } : undefined,
          required: true,
          display_if: {
            [`${draft ? "draft-" : ""}policy-a8908_add_secondary.$.type`]: "person"
          },
          errors: {
            first_name_required: "Required",
            last_name_required: "Required",
            field_required: "Required"
          }
        },
        {
          id: "middle_name",
          type: "free_text_field",
          label: "Middle name",
          eim: has_eim ? {
            field_key: "policy-a8908_add_secondary_middle_name",
            pipeline_association_label: "Policy"
          } : undefined,
          display_if: {
            [`${draft ? "draft-" : ""}policy-a8908_add_secondary.$.type`]: "person"
          }
        },
        {
          id: "entity_name",
          type: "free_text_field",
          label: "Full name of entity",
          eim: has_eim ? {
            field_key: "policy-a8908_add_secondary_entity_name",
            pipeline_association_label: "Policy"
          } : undefined,
          required: true,
          display_if: {
            [`${draft ? "draft-" : ""}policy-a8908_add_secondary.$.type`]: "entity"
          },
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "birthdate",
          type: "date_field",
          label: "Date of birth",
          eim: has_eim ? {
            field_key: "policy-a8908_add_secondary_birthdate",
            pipeline_association_label: "Policy"
          } : undefined,
          required: true,
          display_if: {
            [`${draft ? "draft-" : ""}policy-a8908_add_secondary.$.type`]: "person"
          },
          errors: {
            invalid_value: "Enter a valid date",
            field_required: "Required"
          }
        },
        {
          id: "relationship",
          type: "free_text_field",
          label: "Relationship to the first insured person (in Quebec, relationship to the owner)",
          eim: has_eim ? {
            field_key: "policy-a8908_add_secondary_relationship",
            pipeline_association_label: "Policy"
          } : undefined,
          required: true,
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "email",
          type: "free_text_field",
          label: "Email address (optional)",
          validation: "email",
          eim: has_eim ? {
            field_key: "policy-a8908_add_secondary_email",
            pipeline_association_label: "Policy"
          } : undefined,
          errors: {
            invalid_value: "Enter a valid value"
          }
        },
        {
          id: "percentage",
          type: "number_field",
          label: "% to be paid, leave blank if paid equally",
          min: 0,
          max: 100,
          eim: has_eim ? {
            field_key: "policy-a8908_add_secondary_percentage",
            pipeline_association_label: "Policy"
          } : undefined,
          errors: {
            invalid_value: "Enter a valid number"
          }
        }
      ],
      display_if: {
        $and: [
          {
            $and: [
              {
                "context.application_form": "17-8908"
              },
              {
                "context.coverage.disability": "disability"
              }
            ]
          },
          {
            [`${draft ? "draft-" : ""}policy-a8908_add_rider`]: "yes"
          }
        ]
      },
      should_compile: key === "add",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-a8908_add_secondary` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_add_secondary_pct_validator`,
      type: "iframe_loader",
      src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
      height: "0px",
      input_mapping: {
        rows: `${draft ? "draft-" : ""}policy-a8908_add_secondary`
      },
      meta_data: {
        onRegistered: "inputData = inputData || {}; var rows = inputData.rows; if (!Array.isArray(rows) || rows.length === 0) { return true; } var vals = rows.map(function (r) { return r && r.percentage !== undefined && r.percentage !== null && String(r.percentage).trim() !== '' ? parseFloat(String(r.percentage)) : null; }); var filled = vals.filter(function (v) { return v !== null; }); if (filled.length === 0) { return true; } if (filled.length !== vals.length) { return false; } var total = filled.reduce(function (a, b) { return a + b; }, 0); return Math.abs(total - 100) < 0.001;",
        onUpdated: "inputData = inputData || {}; var rows = inputData.rows; if (!Array.isArray(rows) || rows.length === 0) { return true; } var vals = rows.map(function (r) { return r && r.percentage !== undefined && r.percentage !== null && String(r.percentage).trim() !== '' ? parseFloat(String(r.percentage)) : null; }); var filled = vals.filter(function (v) { return v !== null; }); if (filled.length === 0) { return true; } if (filled.length !== vals.length) { return false; } var total = filled.reduce(function (a, b) { return a + b; }, 0); return Math.abs(total - 100) < 0.001;"
      },
      required: required,
      errors: {
        field_required: "Leave every percentage blank to pay the secondary beneficiaries equally, or give one for each of them totalling 100%."
      },
      display_if: {
        $and: [
          {
            $and: [
              {
                "context.application_form": "17-8908"
              },
              {
                "context.coverage.disability": "disability"
              }
            ]
          },
          {
            [`${draft ? "draft-" : ""}policy-a8908_add_rider`]: "yes"
          }
        ]
      },
      should_compile: key === "add"
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_add_ifl`,
      type: "iframe_loader",
      src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
      height: "0px",
      input_mapping: {
        primary: `${draft ? "draft-" : ""}policy-a8908_add_primary`,
        secondary: `${draft ? "draft-" : ""}policy-a8908_add_secondary`
      },
      meta_data: {
        onRegistered: "inputData = inputData || {}; function nm(r) { if (!r) { return ''; } if (r.type === 'entity') { return r.entity_name || ''; } var n = r.name || {}; return [n.first_name, r.middle_name, n.last_name].filter(function (x) { return !!x; }).join(' '); } function age(r) { if (!r || r.type === 'entity' || !r.birthdate) { return ''; } var p = String(r.birthdate).split('-'); var now = new Date(); var a = now.getFullYear() - parseInt(p[0], 10); var m = now.getMonth() + 1 - parseInt(p[1], 10); if (m < 0 || (m === 0 && now.getDate() < parseInt(p[2], 10))) { a = a - 1; } return String(a); } var o = {}; var P = Array.isArray(inputData.primary) ? inputData.primary : [], S = Array.isArray(inputData.secondary) ? inputData.secondary : []; P.slice(0, 4).forEach(function (r, i) { var k = 'p' + (i + 1) + '_'; o[k + 'name'] = nm(r); o[k + 'age'] = age(r); o[k + 'designation'] = r.designation || ''; o[k + 'relationship'] = r.relationship || ''; o[k + 'pct'] = r.percentage || ''; }); S.slice(0, 4).forEach(function (r, i) { var k = 's' + (i + 1) + '_'; o[k + 'name'] = nm(r); o[k + 'age'] = age(r); o[k + 'relationship'] = r.relationship || ''; o[k + 'pct'] = r.percentage || ''; }); return o;",
        onUpdated: "inputData = inputData || {}; function nm(r) { if (!r) { return ''; } if (r.type === 'entity') { return r.entity_name || ''; } var n = r.name || {}; return [n.first_name, r.middle_name, n.last_name].filter(function (x) { return !!x; }).join(' '); } function age(r) { if (!r || r.type === 'entity' || !r.birthdate) { return ''; } var p = String(r.birthdate).split('-'); var now = new Date(); var a = now.getFullYear() - parseInt(p[0], 10); var m = now.getMonth() + 1 - parseInt(p[1], 10); if (m < 0 || (m === 0 && now.getDate() < parseInt(p[2], 10))) { a = a - 1; } return String(a); } var o = {}; var P = Array.isArray(inputData.primary) ? inputData.primary : [], S = Array.isArray(inputData.secondary) ? inputData.secondary : []; P.slice(0, 4).forEach(function (r, i) { var k = 'p' + (i + 1) + '_'; o[k + 'name'] = nm(r); o[k + 'age'] = age(r); o[k + 'designation'] = r.designation || ''; o[k + 'relationship'] = r.relationship || ''; o[k + 'pct'] = r.percentage || ''; }); S.slice(0, 4).forEach(function (r, i) { var k = 's' + (i + 1) + '_'; o[k + 'name'] = nm(r); o[k + 'age'] = age(r); o[k + 'relationship'] = r.relationship || ''; o[k + 'pct'] = r.percentage || ''; }); return o;"
      },
      display_if: {
        $and: [
          {
            $and: [
              {
                "context.application_form": "17-8908"
              },
              {
                "context.coverage.disability": "disability"
              }
            ]
          },
          {
            [`${draft ? "draft-" : ""}policy-a8908_add_rider`]: "yes"
          }
        ]
      },
      should_compile: key === "add"
    },
    {
      id: `${draft ? "draft-" : ""}policy-child_rider_beneficiaries`,
      type: "multi_sub_form",
      title: "Your beneficiaries for a child’s term life insurance rider (not applicable for My Par Gift policies)",
      max: 2,
      button_text: "Add a beneficiary",
      remove_text: "Remove",
      fields: [
        {
          id: "type",
          type: "radio_group",
          title: "Is this beneficiary a person or an entity?",
          options: [
            {
              value: "person",
              label: "A person"
            },
            {
              value: "entity",
              label: "An entity"
            }
          ],
          eim: has_eim ? {
            field_key: "policy-child_rider_beneficiaries_type",
            pipeline_association_label: "Policy"
          } : undefined,
          required: required,
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "name",
          type: "name_field",
          title: "Name",
          label: {
            first_name: "First name",
            last_name: "Last name"
          },
          eim: has_eim ? {
            field_key: "policy-child_rider_beneficiaries_name",
            pipeline_association_label: "Policy"
          } : undefined,
          required: required,
          display_if: {
            [`${draft ? "draft-" : ""}policy-child_rider_beneficiaries.$.type`]: "person"
          },
          errors: {
            first_name_required: "Required",
            last_name_required: "Required",
            field_required: "Required"
          }
        },
        {
          id: "middle_name",
          type: "free_text_field",
          label: "Middle name",
          eim: has_eim ? {
            field_key: "policy-child_rider_beneficiaries_middle_name",
            pipeline_association_label: "Policy"
          } : undefined,
          display_if: {
            [`${draft ? "draft-" : ""}policy-child_rider_beneficiaries.$.type`]: "person"
          }
        },
        {
          id: "entity_name",
          type: "free_text_field",
          label: "Full name of entity",
          eim: has_eim ? {
            field_key: "policy-child_rider_beneficiaries_entity_name",
            pipeline_association_label: "Policy"
          } : undefined,
          required: required,
          display_if: {
            [`${draft ? "draft-" : ""}policy-child_rider_beneficiaries.$.type`]: "entity"
          },
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "designation",
          type: "radio_group",
          title: "Designation",
          options: [
            {
              value: "revocable",
              label: "Revocable"
            },
            {
              value: "irrevocable",
              label: "Irrevocable"
            }
          ],
          eim: has_eim ? {
            field_key: "policy-child_rider_beneficiaries_designation",
            pipeline_association_label: "Policy"
          } : undefined,
          required: required,
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "birthdate",
          type: "date_field",
          label: "Date of birth",
          eim: has_eim ? {
            field_key: "policy-child_rider_beneficiaries_birthdate",
            pipeline_association_label: "Policy"
          } : undefined,
          required: required,
          display_if: {
            [`${draft ? "draft-" : ""}policy-child_rider_beneficiaries.$.type`]: "person"
          },
          errors: {
            invalid_value: "Enter a valid date",
            field_required: "Required"
          }
        },
        {
          id: "relationship",
          type: "free_text_field",
          label: "Relationship to the children (in Quebec, relationship to the owner)",
          eim: has_eim ? {
            field_key: "policy-child_rider_beneficiaries_relationship",
            pipeline_association_label: "Policy"
          } : undefined,
          required: required,
          errors: {
            field_required: "Required"
          },
          max_length: 32
        },
        {
          id: "email",
          type: "free_text_field",
          label: "Email address (optional)",
          validation: "email",
          eim: has_eim ? {
            field_key: "policy-child_rider_beneficiaries_email",
            pipeline_association_label: "Policy"
          } : undefined,
          errors: {
            invalid_value: "Enter a valid value"
          }
        },
        {
          id: "percentage",
          type: "number_field",
          label: "% to be paid, leave blank if paid equally",
          min: 0,
          max: 100,
          eim: has_eim ? {
            field_key: "policy-child_rider_beneficiaries_percentage",
            pipeline_association_label: "Policy"
          } : undefined,
          errors: {
            invalid_value: "Enter a valid number"
          }
        }
      ],
      required: required,
      display_if: {
        $or: [
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
              },
              {
                "context.policy-plan_type": {
                  $ne: "my_par_gift"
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
          }
        ]
      },
      errors: {
        field_required: "Required",
        generic_error: "Check the rows above"
      },
      should_compile: key === "rider",
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-child_rider_beneficiaries` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-a8908_child_rider_bene_ifl`,
      type: "iframe_loader",
      src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
      height: "0px",
      input_mapping: {
        primary: `${draft ? "draft-" : ""}policy-child_rider_beneficiaries`
      },
      meta_data: {
        onRegistered: "inputData = inputData || {}; function nm(r) { if (!r) { return ''; } if (r.type === 'entity') { return r.entity_name || ''; } var n = r.name || {}; return [n.first_name, r.middle_name, n.last_name].filter(function (x) { return !!x; }).join(' '); } function age(r) { if (!r || r.type === 'entity' || !r.birthdate) { return ''; } var p = String(r.birthdate).split('-'); var now = new Date(); var a = now.getFullYear() - parseInt(p[0], 10); var m = now.getMonth() + 1 - parseInt(p[1], 10); if (m < 0 || (m === 0 && now.getDate() < parseInt(p[2], 10))) { a = a - 1; } return String(a); } var o = {}; var P = Array.isArray(inputData.primary) ? inputData.primary : []; P.slice(0, 4).forEach(function (r, i) { var k = 'p' + (i + 1) + '_'; o[k + 'name'] = nm(r); o[k + 'age'] = age(r); o[k + 'designation'] = r.designation || ''; o[k + 'relationship'] = r.relationship || ''; o[k + 'pct'] = r.percentage || ''; }); return o;",
        onUpdated: "inputData = inputData || {}; function nm(r) { if (!r) { return ''; } if (r.type === 'entity') { return r.entity_name || ''; } var n = r.name || {}; return [n.first_name, r.middle_name, n.last_name].filter(function (x) { return !!x; }).join(' '); } function age(r) { if (!r || r.type === 'entity' || !r.birthdate) { return ''; } var p = String(r.birthdate).split('-'); var now = new Date(); var a = now.getFullYear() - parseInt(p[0], 10); var m = now.getMonth() + 1 - parseInt(p[1], 10); if (m < 0 || (m === 0 && now.getDate() < parseInt(p[2], 10))) { a = a - 1; } return String(a); } var o = {}; var P = Array.isArray(inputData.primary) ? inputData.primary : []; P.slice(0, 4).forEach(function (r, i) { var k = 'p' + (i + 1) + '_'; o[k + 'name'] = nm(r); o[k + 'age'] = age(r); o[k + 'designation'] = r.designation || ''; o[k + 'relationship'] = r.relationship || ''; o[k + 'pct'] = r.percentage || ''; }); return o;"
      },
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
      should_compile: key === "rider"
    },
    {
      id: `${draft ? "draft-" : ""}policy-child_rider_beneficiaries_pct_validator`,
      type: "iframe_loader",
      src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
      height: "0px",
      input_mapping: {
        rows: `${draft ? "draft-" : ""}policy-child_rider_beneficiaries`
      },
      meta_data: {
        onRegistered: "inputData = inputData || {}; var rows = inputData.rows; if (!Array.isArray(rows) || rows.length === 0) { return true; } var vals = rows.map(function (r) { return r && r.percentage !== undefined && r.percentage !== null && String(r.percentage).trim() !== '' ? parseFloat(String(r.percentage)) : null; }); var filled = vals.filter(function (v) { return v !== null; }); if (filled.length === 0) { return true; } if (filled.length !== vals.length) { return false; } var total = filled.reduce(function (a, b) { return a + b; }, 0); return Math.abs(total - 100) < 0.001;",
        onUpdated: "inputData = inputData || {}; var rows = inputData.rows; if (!Array.isArray(rows) || rows.length === 0) { return true; } var vals = rows.map(function (r) { return r && r.percentage !== undefined && r.percentage !== null && String(r.percentage).trim() !== '' ? parseFloat(String(r.percentage)) : null; }); var filled = vals.filter(function (v) { return v !== null; }); if (filled.length === 0) { return true; } if (filled.length !== vals.length) { return false; } var total = filled.reduce(function (a, b) { return a + b; }, 0); return Math.abs(total - 100) < 0.001;"
      },
      required: required,
      errors: {
        field_required: "Leave every percentage blank to pay the child rider beneficiaries equally, or give one for each of them totalling 100%."
      },
      display_if: {
        $or: [
          {
            $and: [
              {
                [`${draft ? "draft-" : ""}policy-children_added`]: "yes"
              },
              {
                "context.policy-plan_type": {
                  $ne: "my_par_gift"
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
          }
        ]
      },
      should_compile: key === "rider"
    },
    {
      id: `${draft ? "draft-" : ""}policy-child_rider_beneficiary_names_ifl`,
      type: "iframe_loader",
      src: "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
      height: "0px",
      input_mapping: {
        rows: `${draft ? "draft-" : ""}policy-child_rider_beneficiaries`
      },
      meta_data: {
        onRegistered: "inputData = inputData || {}; function nm(r) { if (!r) { return ''; } if (r.type === 'entity') { return r.entity_name || ''; } var n = r.name || {}; return [n.first_name, r.middle_name, n.last_name].filter(function (x) { return !!x; }).join(' '); } var b = Array.isArray(inputData.rows) ? inputData.rows : []; return {b1: nm(b[0]), b2: nm(b[1])};",
        onUpdated: "inputData = inputData || {}; function nm(r) { if (!r) { return ''; } if (r.type === 'entity') { return r.entity_name || ''; } var n = r.name || {}; return [n.first_name, r.middle_name, n.last_name].filter(function (x) { return !!x; }).join(' '); } var b = Array.isArray(inputData.rows) ? inputData.rows : []; return {b1: nm(b[0]), b2: nm(b[1])};"
      },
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
      should_compile: key === "rider"
    },
    {
      id: `${draft ? "draft-" : ""}policy-joint_ul_heading`,
      type: "form_paragraph",
      value: "Your beneficiaries for the total account value under a joint last-to-die universal life policy",
      style: "background: #D5E8F9; padding: 8px; border-radius: 4px; border-left: 3px solid #2D8DE2; margin-bottom: 12px; display: inline-block; font-weight: bold; font-size: 14px;",
      display_if: {
        $and: [
          {
            "context.policy-plan_type": "universal_life"
          },
          {
            "context.second_insured": "yes"
          }
        ]
      },
      should_compile: key === "ul_account"
    },
    {
      id: `${draft ? "draft-" : ""}policy-joint_ul_beneficiary_option`,
      type: "radio_group",
      title: "Naming your beneficiaries. Check one:",
      options: [
        {
          value: "surviving_insured",
          label: "You name the surviving insured person as beneficiary"
        },
        {
          value: "named",
          label: "You name: as primary beneficiaries, the primary beneficiaries you designated above, and as contingent beneficiaries, the contingent beneficiaries you designated (if any)"
        }
      ],
      required: required,
      display_if: {
        $and: [
          {
            "context.policy-plan_type": "universal_life"
          },
          {
            "context.second_insured": "yes"
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      should_compile: key === "ul_account",
      eim: hasEim("joint_ul_beneficiary_option", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-joint_ul_beneficiary_option` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${draft ? "draft-" : ""}policy-joint_ul_beneficiary_revocable`,
      type: "checkbox_group",
      title: "If your policy will be governed by Quebec law and your spouse is one of the insureds, the designation may be irrevocable unless you check this box:",
      options: [
        {
          value: "revocable",
          label: "Revocable"
        }
      ],
      display_if: {
        $and: [
          {
            $and: [
              {
                "context.policy-plan_type": "universal_life"
              },
              {
                "context.second_insured": "yes"
              }
            ]
          },
          {
            [`${draft ? "draft-" : ""}policy-joint_ul_beneficiary_option`]: "surviving_insured"
          }
        ]
      },
      should_compile: key === "ul_account",
      eim: hasEim("joint_ul_beneficiary_revocable", fragment_params),
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-policy-joint_ul_beneficiary_revocable` }] : undefined,
      editable: is_client ? true : undefined
    }
  ].filter(({ should_compile }) => should_compile || should_compile === undefined);

  removeShouldCompile(fields);
  return applyDisplayIf(fields, display_if);
};
