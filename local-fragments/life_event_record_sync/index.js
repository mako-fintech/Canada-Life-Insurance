/**
 * Syncs the client's, second insured's, policy's and advisor's saved record data into the Life Event, under the
 * onboarding's field ids, so the Beneficiary Update PDFs print what's already on record. Checkbox groups are synced
 * as arrays and turned back into the checkbox shape by an iframe_loader. Generated once from the onboarding schemas
 * and the 17-8921 / 17-8908 Core mappings; edit by hand from here on.
 *
 * The second insured's fields are listed with "Investor 2" as their association, but there is no Investor 2 picker.
 * Each one is read through the policy's "Second Insured" relationship (`<id>_saved`, from the second insured ID the
 * onboarding saves on the policy) and, for older policies without it, through "Insured Investors" at positions 0 and
 * 1 (`<id>_pos0`, `<id>_pos1`). The field itself takes the saved second insured unless that's the client, then
 * whichever position isn't the client (investor_2-investor_id_sync, on the launch form, decides the same way).
 */
const IFL_SRC = "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html";
const INSURED_POSITIONS = [0, 1];
const PICK_SECOND_INSURED = "inputData = inputData || {}; var c = String(inputData.client || ''); var pick = function (v) { return v === undefined ? null : v; }; if (inputData.saved_id && String(inputData.saved_id) !== c) { return pick(inputData.vs); } if (inputData.id0 && String(inputData.id0) !== c) { return pick(inputData.v0); } if (inputData.id1 && String(inputData.id1) !== c) { return pick(inputData.v1); } return null;";

const fromInsured = (field, id, relationship) => ({
  ...field,
  id,
  eim: { ...field.eim, pipeline_association_label: "Policy", relationship }
});

const fromInsuredInvestors = (field) => [
  fromInsured(field, `${field.id}_saved`, { name: "Second Insured", position: 0 }),
  ...INSURED_POSITIONS.map((position) => fromInsured(field, `${field.id}_pos${position}`, { name: "Insured Investors", position })),
  {
    id: field.id,
    type: "iframe_loader",
    src: IFL_SRC,
    height: "0px",
    input_mapping: {
      client: "investor_1-investor_id_sync",
      saved_id: "policy-second_insured_id_sync",
      id0: "insured_pos0-investor_id_sync",
      id1: "insured_pos1-investor_id_sync",
      vs: `${field.id}_saved`,
      v0: `${field.id}_pos0`,
      v1: `${field.id}_pos1`
    },
    meta_data: {
      onRegistered: PICK_SECOND_INSURED,
      onUpdated: PICK_SECOND_INSURED
    }
  }
];

const FIELDS = [
  {
    "id": "advisor-servicing_code",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "employee-advisor_code",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Advisor"
    }
  },
  {
    "id": "advisor-servicing_name",
    "type": "multi_eim_sync_field",
    "eim": {
      "pipeline_association_label": "Advisor",
      "field_keys": {
        "first_name": {
          "field_key": "employee-name.first_name",
          "primitive_type": "EIM::String"
        },
        "last_name": {
          "field_key": "employee-name.last_name",
          "primitive_type": "EIM::String"
        }
      }
    }
  },
  {
    "id": "advisor-licensed_provinces",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "employee-licensed_provinces",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Advisor"
    }
  },
  {
    "id": "investor_1-bank_account_number",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-bank_account_number",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "policy-bank_account_type",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-bank_account_type",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "investor_1-bank_code",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-bank_code",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "policy-bank_holder_name",
    "type": "multi_eim_sync_field",
    "eim": {
      "pipeline_association_label": "Policy",
      "field_keys": {
        "first_name": {
          "field_key": "policy-bank_holder_name.first_name",
          "primitive_type": "EIM::String"
        },
        "last_name": {
          "field_key": "policy-bank_holder_name.last_name",
          "primitive_type": "EIM::String"
        }
      }
    }
  },
  {
    "id": "investor_1-bank_institution_address",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-bank_institution_address",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "investor_1-bank_institution_name",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-bank_institution_name",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "investor_1-bank_scotiabank_transit",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-bank_scotiabank_transit",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "investor_1-bank_transit",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-bank_transit",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "policy-contingent_owner",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-contingent_owner",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "policy-contingent_owner_age",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-contingent_owner_age",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "policy-contingent_owner_email",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-contingent_owner_email",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "policy-contingent_owner_name",
    "type": "multi_eim_sync_field",
    "eim": {
      "pipeline_association_label": "Policy",
      "field_keys": {
        "first_name": {
          "field_key": "policy-contingent_owner_name.first_name",
          "primitive_type": "EIM::String"
        },
        "last_name": {
          "field_key": "policy-contingent_owner_name.last_name",
          "primitive_type": "EIM::String"
        }
      }
    }
  },
  {
    "id": "policy-contingent_owner_middle_name",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-contingent_owner_middle_name",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "policy-contingent_owner_relationship",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-contingent_owner_relationship",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "policy-correspondence_language",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-correspondence_language",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "policy-debit_amount",
    "type": "multi_eim_sync_field",
    "eim": {
      "pipeline_association_label": "Policy",
      "field_keys": {
        "formatted": {
          "field_key": "policy-debit_amount.formatted",
          "primitive_type": "EIM::String"
        },
        "raw": {
          "field_key": "policy-debit_amount.raw",
          "primitive_type": "EIM::Number"
        }
      }
    }
  },
  {
    "id": "policy-debit_day",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-debit_day",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "policy-debit_day_number",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-debit_day_number",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "entity-business_number",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-entity_owner_business_number",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "entity-charity_number",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-entity_owner_charity_number",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "entity-jurisdiction",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-entity_owner_jurisdiction",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "entity-legal_name",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-entity_owner_legal_name",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "entity-mailing_address",
    "type": "multi_eim_sync_field",
    "eim": {
      "pipeline_association_label": "Policy",
      "field_keys": {
        "building_number": {
          "field_key": "policy-entity_owner_mailing_address.building_number",
          "primitive_type": "EIM::String"
        },
        "city": {
          "field_key": "policy-entity_owner_mailing_address.city",
          "primitive_type": "EIM::String"
        },
        "country": {
          "field_key": "policy-entity_owner_mailing_address.country",
          "primitive_type": "EIM::String"
        },
        "postal_code": {
          "field_key": "policy-entity_owner_mailing_address.postal_code",
          "primitive_type": "EIM::String"
        },
        "state_province_code": {
          "field_key": "policy-entity_owner_mailing_address.state_province_code",
          "primitive_type": "EIM::String"
        },
        "street_name": {
          "field_key": "policy-entity_owner_mailing_address.street_name",
          "primitive_type": "EIM::String"
        },
        "unit_number": {
          "field_key": "policy-entity_owner_mailing_address.unit_number",
          "primitive_type": "EIM::String"
        }
      }
    }
  },
  {
    "id": "entity-neq_or_ein",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-entity_owner_neq_or_ein",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "entity-physical_location",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-entity_owner_physical_location",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "entity-registration_number",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-entity_owner_registration_number",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "entity-type",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-entity_owner_type",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "entity-type_other",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-entity_owner_type_other",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "policy-initial_payment_method",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-initial_payment_method",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "policy-insurance_type",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-insurance_type",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "investor_1-birth_country",
    "type": "multi_eim_sync_field",
    "eim": {
      "pipeline_association_label": "Investor 1",
      "field_keys": {
        "value": {
          "field_key": "investor-birth_country.value",
          "primitive_type": "EIM::String"
        }
      }
    }
  },
  {
    "id": "investor_1-birth_province",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "investor-birth_province",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Investor 1"
    }
  },
  {
    "id": "investor_1-birth_state",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "investor-birth_state",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Investor 1"
    }
  },
  {
    "id": "investor_1-birthdate",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "investor-birthdate",
      "primitive_type": "EIM::Date",
      "pipeline_association_label": "Investor 1"
    }
  },
  {
    "id": "investor_1-birthplace",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "investor-birthplace",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Investor 1"
    }
  },
  {
    "id": "investor_1-citizen_or_pr",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "investor-citizen_or_pr",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Investor 1"
    }
  },
  {
    "id": "investor_1-name",
    "type": "multi_eim_sync_field",
    "eim": {
      "pipeline_association_label": "Investor 1",
      "field_keys": {
        "first_name": {
          "field_key": "investor-name.first_name",
          "primitive_type": "EIM::String"
        },
        "last_name": {
          "field_key": "investor-name.last_name",
          "primitive_type": "EIM::String"
        }
      }
    }
  },
  {
    "id": "investor_1-in_canada_since_birth",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "investor-in_canada_since_birth",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Investor 1"
    }
  },
  {
    "id": "investor_1-middle_name",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "investor-middle_name",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Investor 1"
    }
  },
  {
    "id": "investor_1-months_in_canada",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "investor-months_in_canada",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Investor 1"
    }
  },
  {
    "id": "investor_1-net_worth",
    "type": "multi_eim_sync_field",
    "eim": {
      "pipeline_association_label": "Investor 1",
      "field_keys": {
        "formatted": {
          "field_key": "investor-net_worth.formatted",
          "primitive_type": "EIM::String"
        },
        "raw": {
          "field_key": "investor-net_worth.raw",
          "primitive_type": "EIM::Number"
        }
      }
    }
  },
  {
    "id": "investor_1-other_language",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "investor-other_language",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Investor 1"
    }
  },
  {
    "id": "investor_1-pr_details",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "investor-pr_details",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Investor 1"
    }
  },
  {
    "id": "investor_1-pr_status",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "investor-pr_status",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Investor 1"
    }
  },
  {
    "id": "investor_1-sex",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "investor-sex",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Investor 1"
    }
  },
  {
    "id": "investor_1-sin",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "investor-sin",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Investor 1"
    }
  },
  {
    "id": "investor_1-tax_residency_details",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "investor-tax_residency_details",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Investor 1"
    }
  },
  {
    "id": "investor_1-tax_resident_canada",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "investor-tax_resident_canada",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Investor 1"
    }
  },
  {
    "id": "investor_1-understands_english",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "investor-understands_english",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Investor 1"
    }
  },
  {
    "id": "investor_1-years_in_canada",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "investor-years_in_canada",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Investor 1"
    }
  },
  {
    "id": "investor_2-annual_income",
    "type": "multi_eim_sync_field",
    "eim": {
      "pipeline_association_label": "Investor 2",
      "field_keys": {
        "formatted": {
          "field_key": "investor-annual_income.formatted",
          "primitive_type": "EIM::String"
        },
        "raw": {
          "field_key": "investor-annual_income.raw",
          "primitive_type": "EIM::Number"
        }
      }
    }
  },
  {
    "id": "investor_2-best_phone",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "investor-best_phone",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Investor 2"
    }
  },
  {
    "id": "investor_2-best_time_sync",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "investor-best_time",
      "primitive_type": "EIM::StringArray",
      "pipeline_association_label": "Investor 2"
    }
  },
  {
    "id": "investor_2-best_time",
    "type": "iframe_loader",
    "src": "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
    "height": "0px",
    "input_mapping": {
      "value": "investor_2-best_time_sync"
    },
    "meta_data": {
      "onRegistered": "inputData = inputData || {}; var v = inputData.value; var list = Array.isArray(v) ? v.filter(function (x) { return !!x; }).map(String) : (v ? [String(v)] : []); var out = {}; list.forEach(function (k) { out[k] = k; }); return out;",
      "onUpdated": "inputData = inputData || {}; var v = inputData.value; var list = Array.isArray(v) ? v.filter(function (x) { return !!x; }).map(String) : (v ? [String(v)] : []); var out = {}; list.forEach(function (k) { out[k] = k; }); return out;"
    }
  },
  {
    "id": "investor_2-birth_country",
    "type": "multi_eim_sync_field",
    "eim": {
      "pipeline_association_label": "Investor 2",
      "field_keys": {
        "value": {
          "field_key": "investor-birth_country.value",
          "primitive_type": "EIM::String"
        }
      }
    }
  },
  {
    "id": "investor_2-birth_province",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "investor-birth_province",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Investor 2"
    }
  },
  {
    "id": "investor_2-birth_state",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "investor-birth_state",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Investor 2"
    }
  },
  {
    "id": "investor_2-birthdate",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "investor-birthdate",
      "primitive_type": "EIM::Date",
      "pipeline_association_label": "Investor 2"
    }
  },
  {
    "id": "investor_2-birthplace",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "investor-birthplace",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Investor 2"
    }
  },
  {
    "id": "investor_2-cell_phone",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "investor-cell_phone",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Investor 2"
    }
  },
  {
    "id": "investor_2-citizen_or_pr",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "investor-citizen_or_pr",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Investor 2"
    }
  },
  {
    "id": "investor_2-email",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "investor-email",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Investor 2"
    }
  },
  {
    "id": "investor_2-employment_status",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "investor-employment_status",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Investor 2"
    }
  },
  {
    "id": "investor_2-name",
    "type": "multi_eim_sync_field",
    "eim": {
      "pipeline_association_label": "Investor 2",
      "field_keys": {
        "first_name": {
          "field_key": "investor-name.first_name",
          "primitive_type": "EIM::String"
        },
        "last_name": {
          "field_key": "investor-name.last_name",
          "primitive_type": "EIM::String"
        }
      }
    }
  },
  {
    "id": "investor_2-home_phone",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "investor-home_phone",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Investor 2"
    }
  },
  {
    "id": "investor_2-in_canada_since_birth",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "investor-in_canada_since_birth",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Investor 2"
    }
  },
  {
    "id": "investor_2-mailing_address",
    "type": "multi_eim_sync_field",
    "eim": {
      "pipeline_association_label": "Investor 2",
      "field_keys": {
        "building_number": {
          "field_key": "investor-mailing_address.building_number",
          "primitive_type": "EIM::String"
        },
        "city": {
          "field_key": "investor-mailing_address.city",
          "primitive_type": "EIM::String"
        },
        "country": {
          "field_key": "investor-mailing_address.country",
          "primitive_type": "EIM::String"
        },
        "postal_code": {
          "field_key": "investor-mailing_address.postal_code",
          "primitive_type": "EIM::String"
        },
        "state_province_code": {
          "field_key": "investor-mailing_address.state_province_code",
          "primitive_type": "EIM::String"
        },
        "street_name": {
          "field_key": "investor-mailing_address.street_name",
          "primitive_type": "EIM::String"
        },
        "unit_number": {
          "field_key": "investor-mailing_address.unit_number",
          "primitive_type": "EIM::String"
        }
      }
    }
  },
  {
    "id": "investor_2-middle_name",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "investor-middle_name",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Investor 2"
    }
  },
  {
    "id": "investor_2-months_in_canada",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "investor-months_in_canada",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Investor 2"
    }
  },
  {
    "id": "investor_2-net_worth",
    "type": "multi_eim_sync_field",
    "eim": {
      "pipeline_association_label": "Investor 2",
      "field_keys": {
        "formatted": {
          "field_key": "investor-net_worth.formatted",
          "primitive_type": "EIM::String"
        },
        "raw": {
          "field_key": "investor-net_worth.raw",
          "primitive_type": "EIM::Number"
        }
      }
    }
  },
  {
    "id": "investor_2-occupation",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "investor-occupation",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Investor 2"
    }
  },
  {
    "id": "investor_2-other_language",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "investor-other_language",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Investor 2"
    }
  },
  {
    "id": "investor_2-pr_details",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "investor-pr_details",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Investor 2"
    }
  },
  {
    "id": "investor_2-pr_status",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "investor-pr_status",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Investor 2"
    }
  },
  {
    "id": "investor_2-residence_location",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "investor-residence_location",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Investor 2"
    }
  },
  {
    "id": "investor_2-sex",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "investor-sex",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Investor 2"
    }
  },
  {
    "id": "investor_2-sin",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "investor-sin",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Investor 2"
    }
  },
  {
    "id": "investor_2-tax_residency_details",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "investor-tax_residency_details",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Investor 2"
    }
  },
  {
    "id": "investor_2-tax_resident_canada",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "investor-tax_resident_canada",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Investor 2"
    }
  },
  {
    "id": "investor_2-understands_english",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "investor-understands_english",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Investor 2"
    }
  },
  {
    "id": "investor_2-work_phone",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "investor-work_phone",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Investor 2"
    }
  },
  {
    "id": "investor_2-years_in_canada",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "investor-years_in_canada",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Investor 2"
    }
  },
  {
    "id": "policy-irrevocable_beneficiary_name",
    "type": "multi_eim_sync_field",
    "eim": {
      "pipeline_association_label": "Policy",
      "field_keys": {
        "first_name": {
          "field_key": "policy-irrevocable_beneficiary_name.first_name",
          "primitive_type": "EIM::String"
        },
        "last_name": {
          "field_key": "policy-irrevocable_beneficiary_name.last_name",
          "primitive_type": "EIM::String"
        }
      }
    }
  },
  {
    "id": "policy-joint_bank_holder_name",
    "type": "multi_eim_sync_field",
    "eim": {
      "pipeline_association_label": "Policy",
      "field_keys": {
        "first_name": {
          "field_key": "policy-joint_bank_holder_name.first_name",
          "primitive_type": "EIM::String"
        },
        "last_name": {
          "field_key": "policy-joint_bank_holder_name.last_name",
          "primitive_type": "EIM::String"
        }
      }
    }
  },
  {
    "id": "policy-monthly_pad_source",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-monthly_pad_source",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "policy-mpg_donor_name",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-mpg_donor_name",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "policy-mpg_payment_method",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-mpg_payment_method",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "owner-best_phone",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-owner_1_best_phone",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "owner-best_time_sync",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-owner_1_best_time",
      "primitive_type": "EIM::StringArray",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "owner-best_time",
    "type": "iframe_loader",
    "src": "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
    "height": "0px",
    "input_mapping": {
      "value": "owner-best_time_sync"
    },
    "meta_data": {
      "onRegistered": "inputData = inputData || {}; var v = inputData.value; var list = Array.isArray(v) ? v.filter(function (x) { return !!x; }).map(String) : (v ? [String(v)] : []); var out = {}; list.forEach(function (k) { out[k] = k; }); return out;",
      "onUpdated": "inputData = inputData || {}; var v = inputData.value; var list = Array.isArray(v) ? v.filter(function (x) { return !!x; }).map(String) : (v ? [String(v)] : []); var out = {}; list.forEach(function (k) { out[k] = k; }); return out;"
    }
  },
  {
    "id": "owner-birthdate",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-owner_1_birthdate",
      "primitive_type": "EIM::Date",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "owner-cell_phone",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-owner_1_cell_phone",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "owner-email",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-owner_1_email",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "owner-name",
    "type": "multi_eim_sync_field",
    "eim": {
      "pipeline_association_label": "Policy",
      "field_keys": {
        "first_name": {
          "field_key": "policy-owner_1_name.first_name",
          "primitive_type": "EIM::String"
        },
        "last_name": {
          "field_key": "policy-owner_1_name.last_name",
          "primitive_type": "EIM::String"
        }
      }
    }
  },
  {
    "id": "owner-home_phone",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-owner_1_home_phone",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "owner-mailing_address",
    "type": "multi_eim_sync_field",
    "eim": {
      "pipeline_association_label": "Policy",
      "field_keys": {
        "building_number": {
          "field_key": "policy-owner_1_mailing_address.building_number",
          "primitive_type": "EIM::String"
        },
        "city": {
          "field_key": "policy-owner_1_mailing_address.city",
          "primitive_type": "EIM::String"
        },
        "country": {
          "field_key": "policy-owner_1_mailing_address.country",
          "primitive_type": "EIM::String"
        },
        "postal_code": {
          "field_key": "policy-owner_1_mailing_address.postal_code",
          "primitive_type": "EIM::String"
        },
        "state_province_code": {
          "field_key": "policy-owner_1_mailing_address.state_province_code",
          "primitive_type": "EIM::String"
        },
        "street_name": {
          "field_key": "policy-owner_1_mailing_address.street_name",
          "primitive_type": "EIM::String"
        },
        "unit_number": {
          "field_key": "policy-owner_1_mailing_address.unit_number",
          "primitive_type": "EIM::String"
        }
      }
    }
  },
  {
    "id": "owner-middle_name",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-owner_1_middle_name",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "owner-proprietorship_name",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-owner_1_proprietorship_name",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "owner-relationship",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-owner_1_relationship",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "owner-residence_location",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-owner_1_residence_location",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "owner-sex",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-owner_1_sex",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "owner-sin",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-owner_1_sin",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "owner-work_phone",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-owner_1_work_phone",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "joint_owner-best_phone",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-owner_2_best_phone",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "joint_owner-best_time_sync",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-owner_2_best_time",
      "primitive_type": "EIM::StringArray",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "joint_owner-best_time",
    "type": "iframe_loader",
    "src": "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
    "height": "0px",
    "input_mapping": {
      "value": "joint_owner-best_time_sync"
    },
    "meta_data": {
      "onRegistered": "inputData = inputData || {}; var v = inputData.value; var list = Array.isArray(v) ? v.filter(function (x) { return !!x; }).map(String) : (v ? [String(v)] : []); var out = {}; list.forEach(function (k) { out[k] = k; }); return out;",
      "onUpdated": "inputData = inputData || {}; var v = inputData.value; var list = Array.isArray(v) ? v.filter(function (x) { return !!x; }).map(String) : (v ? [String(v)] : []); var out = {}; list.forEach(function (k) { out[k] = k; }); return out;"
    }
  },
  {
    "id": "joint_owner-birthdate",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-owner_2_birthdate",
      "primitive_type": "EIM::Date",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "joint_owner-cell_phone",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-owner_2_cell_phone",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "joint_owner-home_phone",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-owner_2_home_phone",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "joint_owner-mailing_address",
    "type": "multi_eim_sync_field",
    "eim": {
      "pipeline_association_label": "Policy",
      "field_keys": {
        "building_number": {
          "field_key": "policy-owner_2_mailing_address.building_number",
          "primitive_type": "EIM::String"
        },
        "city": {
          "field_key": "policy-owner_2_mailing_address.city",
          "primitive_type": "EIM::String"
        },
        "country": {
          "field_key": "policy-owner_2_mailing_address.country",
          "primitive_type": "EIM::String"
        },
        "postal_code": {
          "field_key": "policy-owner_2_mailing_address.postal_code",
          "primitive_type": "EIM::String"
        },
        "state_province_code": {
          "field_key": "policy-owner_2_mailing_address.state_province_code",
          "primitive_type": "EIM::String"
        },
        "street_name": {
          "field_key": "policy-owner_2_mailing_address.street_name",
          "primitive_type": "EIM::String"
        },
        "unit_number": {
          "field_key": "policy-owner_2_mailing_address.unit_number",
          "primitive_type": "EIM::String"
        }
      }
    }
  },
  {
    "id": "joint_owner-middle_name",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-owner_2_middle_name",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "joint_owner-relationship",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-owner_2_relationship",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "joint_owner-residence_location",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-owner_2_residence_location",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "joint_owner-sex",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-owner_2_sex",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "joint_owner-sin",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-owner_2_sin",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "joint_owner-type",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-owner_2_type",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "joint_owner-work_phone",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-owner_2_work_phone",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "policy-owner_survivorship_option",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-owner_survivorship_option",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "policy-parent_1_net_worth",
    "type": "multi_eim_sync_field",
    "eim": {
      "pipeline_association_label": "Policy",
      "field_keys": {
        "formatted": {
          "field_key": "policy-parent_1_net_worth.formatted",
          "primitive_type": "EIM::String"
        },
        "raw": {
          "field_key": "policy-parent_1_net_worth.raw",
          "primitive_type": "EIM::Number"
        }
      }
    }
  },
  {
    "id": "policy-parent_2_net_worth",
    "type": "multi_eim_sync_field",
    "eim": {
      "pipeline_association_label": "Policy",
      "field_keys": {
        "formatted": {
          "field_key": "policy-parent_2_net_worth.formatted",
          "primitive_type": "EIM::String"
        },
        "raw": {
          "field_key": "policy-parent_2_net_worth.raw",
          "primitive_type": "EIM::Number"
        }
      }
    }
  },
  {
    "id": "policy-parents_combined_net_worth",
    "type": "multi_eim_sync_field",
    "eim": {
      "pipeline_association_label": "Policy",
      "field_keys": {
        "formatted": {
          "field_key": "policy-parents_combined_net_worth.formatted",
          "primitive_type": "EIM::String"
        },
        "raw": {
          "field_key": "policy-parents_combined_net_worth.raw",
          "primitive_type": "EIM::Number"
        }
      }
    }
  },
  {
    "id": "policy-premium_frequency",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-premium_frequency",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "policy-replacing",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-replacing",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "policy-source_of_funds_sync",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-source_of_funds",
      "primitive_type": "EIM::StringArray",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "policy-source_of_funds",
    "type": "iframe_loader",
    "src": "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
    "height": "0px",
    "input_mapping": {
      "value": "policy-source_of_funds_sync"
    },
    "meta_data": {
      "onRegistered": "inputData = inputData || {}; var v = inputData.value; var list = Array.isArray(v) ? v.filter(function (x) { return !!x; }).map(String) : (v ? [String(v)] : []); var out = {}; list.forEach(function (k) { out[k] = k; }); return out;",
      "onUpdated": "inputData = inputData || {}; var v = inputData.value; var list = Array.isArray(v) ? v.filter(function (x) { return !!x; }).map(String) : (v ? [String(v)] : []); var out = {}; list.forEach(function (k) { out[k] = k; }); return out;"
    }
  },
  {
    "id": "policy-survivorship_non_quebec",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-survivorship_non_quebec",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "policy-survivorship_quebec",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-survivorship_quebec",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "policy-ul_deduction_account",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-ul_deduction_account",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "policy-ul_deduction_method",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-ul_deduction_method",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "payor-best_phone",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-waiver_person_best_phone",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "payor-best_time_sync",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-waiver_person_best_time",
      "primitive_type": "EIM::StringArray",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "payor-best_time",
    "type": "iframe_loader",
    "src": "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
    "height": "0px",
    "input_mapping": {
      "value": "payor-best_time_sync"
    },
    "meta_data": {
      "onRegistered": "inputData = inputData || {}; var v = inputData.value; var list = Array.isArray(v) ? v.filter(function (x) { return !!x; }).map(String) : (v ? [String(v)] : []); var out = {}; list.forEach(function (k) { out[k] = k; }); return out;",
      "onUpdated": "inputData = inputData || {}; var v = inputData.value; var list = Array.isArray(v) ? v.filter(function (x) { return !!x; }).map(String) : (v ? [String(v)] : []); var out = {}; list.forEach(function (k) { out[k] = k; }); return out;"
    }
  },
  {
    "id": "payor-birthdate",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-waiver_person_birthdate",
      "primitive_type": "EIM::Date",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "payor-cell_phone",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-waiver_person_cell_phone",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "waiver_payor-email",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-waiver_person_email",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "payor-name",
    "type": "multi_eim_sync_field",
    "eim": {
      "pipeline_association_label": "Policy",
      "field_keys": {
        "first_name": {
          "field_key": "policy-waiver_person_name.first_name",
          "primitive_type": "EIM::String"
        },
        "last_name": {
          "field_key": "policy-waiver_person_name.last_name",
          "primitive_type": "EIM::String"
        }
      }
    }
  },
  {
    "id": "payor-home_phone",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-waiver_person_home_phone",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "payor-mailing_address",
    "type": "multi_eim_sync_field",
    "eim": {
      "pipeline_association_label": "Policy",
      "field_keys": {
        "building_number": {
          "field_key": "policy-waiver_person_mailing_address.building_number",
          "primitive_type": "EIM::String"
        },
        "city": {
          "field_key": "policy-waiver_person_mailing_address.city",
          "primitive_type": "EIM::String"
        },
        "country": {
          "field_key": "policy-waiver_person_mailing_address.country",
          "primitive_type": "EIM::String"
        },
        "postal_code": {
          "field_key": "policy-waiver_person_mailing_address.postal_code",
          "primitive_type": "EIM::String"
        },
        "state_province_code": {
          "field_key": "policy-waiver_person_mailing_address.state_province_code",
          "primitive_type": "EIM::String"
        },
        "street_name": {
          "field_key": "policy-waiver_person_mailing_address.street_name",
          "primitive_type": "EIM::String"
        },
        "unit_number": {
          "field_key": "policy-waiver_person_mailing_address.unit_number",
          "primitive_type": "EIM::String"
        }
      }
    }
  },
  {
    "id": "payor-middle_name",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-waiver_person_middle_name",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "payor-relationship",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-waiver_person_relationship",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "payor-residence_location",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-waiver_person_residence_location",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "payor-sex",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-waiver_person_sex",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "payor-sin",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-waiver_person_sin",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "payor-work_phone",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-waiver_person_work_phone",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "policy-bank_holder",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-bank_holder",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "policy-joint_bank_holder",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-joint_bank_holder",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "owner-annual_income",
    "type": "multi_eim_sync_field",
    "eim": {
      "pipeline_association_label": "Policy",
      "field_keys": {
        "formatted": {
          "field_key": "policy-owner_1_annual_income.formatted",
          "primitive_type": "EIM::String"
        },
        "raw": {
          "field_key": "policy-owner_1_annual_income.raw",
          "primitive_type": "EIM::Number"
        }
      }
    }
  },
  {
    "id": "owner-employer",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-owner_1_employer",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "owner-employer_business",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-owner_1_employer_business",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "owner-other_income_home",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-owner_1_other_income_home",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "owner-id_expiry_date",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-owner_1_id_expiry_date",
      "primitive_type": "EIM::Date",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "owner-id_issue_date",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-owner_1_id_issue_date",
      "primitive_type": "EIM::Date",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "owner-id_jurisdiction",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-owner_1_id_jurisdiction",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "owner-id_number",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-owner_1_id_number",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "owner-id_type",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-owner_1_id_type",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "owner-id_type_other",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-owner_1_id_type_other",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "owner-net_worth",
    "type": "multi_eim_sync_field",
    "eim": {
      "pipeline_association_label": "Policy",
      "field_keys": {
        "formatted": {
          "field_key": "policy-owner_1_net_worth.formatted",
          "primitive_type": "EIM::String"
        },
        "raw": {
          "field_key": "policy-owner_1_net_worth.raw",
          "primitive_type": "EIM::Number"
        }
      }
    }
  },
  {
    "id": "owner-occupation_title",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-owner_1_occupation_title",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "owner-other_income_employed",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-owner_1_other_income_employed",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "owner-recent_employer_business",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-owner_1_recent_employer_business",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "owner-recent_employer",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-owner_1_recent_employer",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "owner-recent_occupation",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-owner_1_recent_occupation",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "owner-other_income_retired",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-owner_1_other_income_retired",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "joint_owner-annual_income",
    "type": "multi_eim_sync_field",
    "eim": {
      "pipeline_association_label": "Policy",
      "field_keys": {
        "formatted": {
          "field_key": "policy-owner_2_annual_income.formatted",
          "primitive_type": "EIM::String"
        },
        "raw": {
          "field_key": "policy-owner_2_annual_income.raw",
          "primitive_type": "EIM::Number"
        }
      }
    }
  },
  {
    "id": "joint_owner-employer",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-owner_2_employer",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "joint_owner-employer_business",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-owner_2_employer_business",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "joint_owner-other_income_home",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-owner_2_other_income_home",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "joint_owner-id_expiry_date",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-owner_2_id_expiry_date",
      "primitive_type": "EIM::Date",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "joint_owner-id_issue_date",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-owner_2_id_issue_date",
      "primitive_type": "EIM::Date",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "joint_owner-id_jurisdiction",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-owner_2_id_jurisdiction",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "joint_owner-id_number",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-owner_2_id_number",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "joint_owner-id_type",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-owner_2_id_type",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "joint_owner-id_type_other",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-owner_2_id_type_other",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "joint_owner-net_worth",
    "type": "multi_eim_sync_field",
    "eim": {
      "pipeline_association_label": "Policy",
      "field_keys": {
        "formatted": {
          "field_key": "policy-owner_2_net_worth.formatted",
          "primitive_type": "EIM::String"
        },
        "raw": {
          "field_key": "policy-owner_2_net_worth.raw",
          "primitive_type": "EIM::Number"
        }
      }
    }
  },
  {
    "id": "joint_owner-occupation_title",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-owner_2_occupation_title",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "joint_owner-other_income_employed",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-owner_2_other_income_employed",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "joint_owner-recent_employer_business",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-owner_2_recent_employer_business",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "joint_owner-recent_employer",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-owner_2_recent_employer",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "joint_owner-recent_occupation",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-owner_2_recent_occupation",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "joint_owner-other_income_retired",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-owner_2_other_income_retired",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "policy-third_party",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-third_party",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "third_party-birthdate",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-third_party_birthdate",
      "primitive_type": "EIM::Date",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "third_party-business",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-third_party_business",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "third_party-address",
    "type": "multi_eim_sync_field",
    "eim": {
      "pipeline_association_label": "Policy",
      "field_keys": {
        "building_number": {
          "field_key": "policy-third_party_address.building_number",
          "primitive_type": "EIM::String"
        },
        "city": {
          "field_key": "policy-third_party_address.city",
          "primitive_type": "EIM::String"
        },
        "country": {
          "field_key": "policy-third_party_address.country",
          "primitive_type": "EIM::String"
        },
        "postal_code": {
          "field_key": "policy-third_party_address.postal_code",
          "primitive_type": "EIM::String"
        },
        "state_province_code": {
          "field_key": "policy-third_party_address.state_province_code",
          "primitive_type": "EIM::String"
        },
        "street_name": {
          "field_key": "policy-third_party_address.street_name",
          "primitive_type": "EIM::String"
        },
        "unit_number": {
          "field_key": "policy-third_party_address.unit_number",
          "primitive_type": "EIM::String"
        }
      }
    }
  },
  {
    "id": "third_party-employer",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-third_party_employer",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "third_party-entity_name",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-third_party_entity_name",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "third_party-name",
    "type": "multi_eim_sync_field",
    "eim": {
      "pipeline_association_label": "Policy",
      "field_keys": {
        "first_name": {
          "field_key": "policy-third_party_name.first_name",
          "primitive_type": "EIM::String"
        },
        "last_name": {
          "field_key": "policy-third_party_name.last_name",
          "primitive_type": "EIM::String"
        }
      }
    }
  },
  {
    "id": "third_party-funds",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-third_party_funds",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "third_party-role",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-third_party_role",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "third_party-jurisdiction",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-third_party_jurisdiction",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "third_party-occupation",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-third_party_occupation",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "third_party-phone",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-third_party_phone",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "third_party-registration_number",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-third_party_registration_number",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "third_party-relationship",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-third_party_relationship",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "third_party-role_other",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-third_party_role_other",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "policy-poa_id_expiry_date",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-poa_id_expiry_date",
      "primitive_type": "EIM::Date",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "policy-poa_id_issue_date",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-poa_id_issue_date",
      "primitive_type": "EIM::Date",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "policy-poa_id_jurisdiction",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-poa_id_jurisdiction",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "policy-poa_id_number",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-poa_id_number",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "policy-poa_id_type",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-poa_id_type",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "investor_1-birth_jurisdiction",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "investor-birth_jurisdiction",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Investor 1"
    }
  },
  {
    "id": "investor_1-marital_status",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "investor-marital_status",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Investor 1"
    }
  },
  {
    "id": "investor_1-residence_jurisdiction",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "investor-residence_jurisdiction",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Investor 1"
    }
  },
  {
    "id": "investor_2-annual_bonus",
    "type": "multi_eim_sync_field",
    "eim": {
      "pipeline_association_label": "Investor 2",
      "field_keys": {
        "formatted": {
          "field_key": "investor-annual_bonus.formatted",
          "primitive_type": "EIM::String"
        },
        "raw": {
          "field_key": "investor-annual_bonus.raw",
          "primitive_type": "EIM::Number"
        }
      }
    }
  },
  {
    "id": "investor_2-annual_earned_income",
    "type": "multi_eim_sync_field",
    "eim": {
      "pipeline_association_label": "Investor 2",
      "field_keys": {
        "formatted": {
          "field_key": "investor-annual_earned_income.formatted",
          "primitive_type": "EIM::String"
        },
        "raw": {
          "field_key": "investor-annual_earned_income.raw",
          "primitive_type": "EIM::Number"
        }
      }
    }
  },
  {
    "id": "investor_2-annual_unearned_income",
    "type": "multi_eim_sync_field",
    "eim": {
      "pipeline_association_label": "Investor 2",
      "field_keys": {
        "formatted": {
          "field_key": "investor-annual_unearned_income.formatted",
          "primitive_type": "EIM::String"
        },
        "raw": {
          "field_key": "investor-annual_unearned_income.raw",
          "primitive_type": "EIM::Number"
        }
      }
    }
  },
  {
    "id": "investor_2-birth_jurisdiction",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "investor-birth_jurisdiction",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Investor 2"
    }
  },
  {
    "id": "investor_2-employer_business",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "investor-employer_business",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Investor 2"
    }
  },
  {
    "id": "investor_2-employer_address",
    "type": "multi_eim_sync_field",
    "eim": {
      "pipeline_association_label": "Investor 2",
      "field_keys": {
        "building_number": {
          "field_key": "investor-employer_address.building_number",
          "primitive_type": "EIM::String"
        },
        "city": {
          "field_key": "investor-employer_address.city",
          "primitive_type": "EIM::String"
        },
        "country": {
          "field_key": "investor-employer_address.country",
          "primitive_type": "EIM::String"
        },
        "postal_code": {
          "field_key": "investor-employer_address.postal_code",
          "primitive_type": "EIM::String"
        },
        "state_province_code": {
          "field_key": "investor-employer_address.state_province_code",
          "primitive_type": "EIM::String"
        },
        "street_name": {
          "field_key": "investor-employer_address.street_name",
          "primitive_type": "EIM::String"
        },
        "unit_number": {
          "field_key": "investor-employer_address.unit_number",
          "primitive_type": "EIM::String"
        }
      }
    }
  },
  {
    "id": "investor_2-employer_name",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "investor-employer_name",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Investor 2"
    }
  },
  {
    "id": "investor_2-marital_status",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "investor-marital_status",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Investor 2"
    }
  },
  {
    "id": "investor_2-residence_jurisdiction",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "investor-residence_jurisdiction",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Investor 2"
    }
  },
  {
    "id": "investor_2-unearned_income_source",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "investor-unearned_income_source",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Investor 2"
    }
  },
  {
    "id": "investor_2-years_employed",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "investor-years_employed",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Investor 2"
    }
  },
  {
    "id": "policy-province_signed",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "policy-province_signed",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Policy"
    }
  },
  {
    "id": "entity-mailing_address_line",
    "type": "iframe_loader",
    "src": "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
    "height": "0px",
    "input_mapping": {
      "address": "entity-mailing_address"
    },
    "meta_data": {
      "onRegistered": "inputData = inputData || {}; var a = inputData.address || {}; var num = [a.unit_number, a.building_number].filter(function (x) { return !!x; }).join('-'); var line = [num, a.street_name].filter(function (x) { return !!x; }).join(' '); return line || null;",
      "onUpdated": "inputData = inputData || {}; var a = inputData.address || {}; var num = [a.unit_number, a.building_number].filter(function (x) { return !!x; }).join('-'); var line = [num, a.street_name].filter(function (x) { return !!x; }).join(' '); return line || null;"
    }
  },
  {
    "id": "investor_2-employment_line",
    "type": "iframe_loader",
    "src": "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
    "height": "0px",
    "input_mapping": {
      "status": "investor_2-employment_status",
      "employer": "investor_2-employer_name",
      "years": "investor_2-years_employed"
    },
    "meta_data": {
      "onRegistered": "inputData = inputData || {}; var s = inputData.status; var emp = inputData.employer; var y = inputData.years; if (!s) { return null; } var who = s === 'self_employed' ? 'Self-employed' : (emp || ''); var yrs = (y || y === 0) && String(y) !== '' ? String(y) + (String(y) === '1' ? ' year' : ' years') : ''; var out = [who, yrs].filter(function (x) { return !!x; }).join(', '); return out || null;",
      "onUpdated": "inputData = inputData || {}; var s = inputData.status; var emp = inputData.employer; var y = inputData.years; if (!s) { return null; } var who = s === 'self_employed' ? 'Self-employed' : (emp || ''); var yrs = (y || y === 0) && String(y) !== '' ? String(y) + (String(y) === '1' ? ' year' : ' years') : ''; var out = [who, yrs].filter(function (x) { return !!x; }).join(', '); return out || null;"
    }
  },
  {
    "id": "investor_2-mailing_address_line",
    "type": "iframe_loader",
    "src": "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
    "height": "0px",
    "input_mapping": {
      "address": "investor_2-mailing_address"
    },
    "meta_data": {
      "onRegistered": "inputData = inputData || {}; var a = inputData.address || {}; var num = [a.unit_number, a.building_number].filter(function (x) { return !!x; }).join('-'); var line = [num, a.street_name].filter(function (x) { return !!x; }).join(' '); return line || null;",
      "onUpdated": "inputData = inputData || {}; var a = inputData.address || {}; var num = [a.unit_number, a.building_number].filter(function (x) { return !!x; }).join('-'); var line = [num, a.street_name].filter(function (x) { return !!x; }).join(' '); return line || null;"
    }
  },
  {
    "id": "owner-mailing_address_line",
    "type": "iframe_loader",
    "src": "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
    "height": "0px",
    "input_mapping": {
      "address": "owner-mailing_address"
    },
    "meta_data": {
      "onRegistered": "inputData = inputData || {}; var a = inputData.address || {}; var num = [a.unit_number, a.building_number].filter(function (x) { return !!x; }).join('-'); var line = [num, a.street_name].filter(function (x) { return !!x; }).join(' '); return line || null;",
      "onUpdated": "inputData = inputData || {}; var a = inputData.address || {}; var num = [a.unit_number, a.building_number].filter(function (x) { return !!x; }).join('-'); var line = [num, a.street_name].filter(function (x) { return !!x; }).join(' '); return line || null;"
    }
  },
  {
    "id": "joint_owner-mailing_address_line",
    "type": "iframe_loader",
    "src": "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
    "height": "0px",
    "input_mapping": {
      "address": "joint_owner-mailing_address"
    },
    "meta_data": {
      "onRegistered": "inputData = inputData || {}; var a = inputData.address || {}; var num = [a.unit_number, a.building_number].filter(function (x) { return !!x; }).join('-'); var line = [num, a.street_name].filter(function (x) { return !!x; }).join(' '); return line || null;",
      "onUpdated": "inputData = inputData || {}; var a = inputData.address || {}; var num = [a.unit_number, a.building_number].filter(function (x) { return !!x; }).join('-'); var line = [num, a.street_name].filter(function (x) { return !!x; }).join(' '); return line || null;"
    }
  },
  {
    "id": "payor-mailing_address_line",
    "type": "iframe_loader",
    "src": "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
    "height": "0px",
    "input_mapping": {
      "address": "payor-mailing_address"
    },
    "meta_data": {
      "onRegistered": "inputData = inputData || {}; var a = inputData.address || {}; var num = [a.unit_number, a.building_number].filter(function (x) { return !!x; }).join('-'); var line = [num, a.street_name].filter(function (x) { return !!x; }).join(' '); return line || null;",
      "onUpdated": "inputData = inputData || {}; var a = inputData.address || {}; var num = [a.unit_number, a.building_number].filter(function (x) { return !!x; }).join('-'); var line = [num, a.street_name].filter(function (x) { return !!x; }).join(' '); return line || null;"
    }
  },
  {
    "id": "policy-a8908_owners_ifl",
    "type": "iframe_loader",
    "src": "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
    "height": "0px",
    "input_mapping": {
      "kind": "policy-owner_kind",
      "t1": "owner-type",
      "joint": "policy-joint_owner",
      "t2": "joint_owner-type",
      "etype": "entity-type",
      "ename": "entity-legal_name",
      "ea": "entity-mailing_address",
      "el": "entity-physical_location",
      "ebn": "entity-business_number",
      "eneq": "entity-neq_or_ein",
      "sopt": "policy-owner_survivorship_option",
      "snq": "policy-survivorship_non_quebec",
      "sq": "policy-survivorship_quebec",
      "n1": "owner-name",
      "n1m": "owner-middle_name",
      "n1b": "owner-birthdate",
      "n1s": "owner-sex",
      "n1r": "owner-relationship",
      "n1a": "owner-mailing_address",
      "n1l": "owner-residence_location",
      "n1sin": "owner-sin",
      "n2": "joint_owner-name",
      "n2m": "joint_owner-middle_name",
      "n2b": "joint_owner-birthdate",
      "n2s": "joint_owner-sex",
      "n2r": "joint_owner-relationship",
      "n2a": "joint_owner-mailing_address",
      "n2l": "joint_owner-residence_location",
      "n2sin": "joint_owner-sin"
    },
    "meta_data": {
      "onRegistered": "inputData = inputData || {}; function nm(n, m) { n = n || {}; return [n.first_name, m, n.last_name].filter(function (x) { return !!x; }).join(' '); }\nfunction ln(a) { a = a || {}; var num = [a.unit_number, a.building_number].filter(function (x) { return !!x; }).join('-'); return [num, a.street_name].filter(function (x) { return !!x; }).join(' '); }\nvar d = inputData, o = {};\nvar person = d.kind === 'person', entity = d.kind === 'entity', joint = person && d.joint === 'yes';\nvar o1ins = person && d.t1 === 'same_as_insured', o2ins = joint && d.t2 === 'same_as_joint_insured';\nif (o1ins && !joint) { o.all_products = 'first_insured'; } else if (o1ins && o2ins) { o.life = 'both_insureds'; o.ci = 'first_insured'; } else if (person || entity) { o.all_products = 'other_named'; }\nfunction person_block(p, n, m, b, s, r, a, l, sin) { o[p + 'name'] = nm(n, m); o[p + 'birthdate'] = b || ''; o[p + 'sex'] = s || ''; o[p + 'relationship'] = r || '';\n  a = a || {}; o[p + 'address'] = ln(a); o[p + 'city'] = a.city || ''; o[p + 'province'] = a.state_province_code || ''; o[p + 'postal'] = a.postal_code || ''; o[p + 'location'] = l || ''; o[p + 'sin'] = sin || ''; }\nif (person && d.t1 === 'as_named') { person_block('o1_', d.n1, d.n1m, d.n1b, d.n1s, d.n1r, d.n1a, d.n1l, d.n1sin); }\nif (entity) { o.o1_name = d.ename || ''; var ea = d.ea || {}; o.o1_address = ln(ea); o.o1_city = ea.city || ''; o.o1_province = ea.state_province_code || '';\n  o.o1_postal = ea.postal_code || ''; o.o1_location = d.el || ''; o.o1_bn = d.ebn || ''; o.o1_neq = d.eneq || ''; }\nif (joint && d.t2 === 'as_named') { person_block('o2_', d.n2, d.n2m, d.n2b, d.n2s, d.n2r, d.n2a, d.n2l, d.n2sin); }\nif (d.sopt === 'as_indicated') { o.survivorship = d.snq === 'to_surviving_owner' ? 'nq_surviving' : d.snq === 'to_estate' ? 'nq_estate' : d.sq === 'to_estate' ? 'q_estate' : d.sq === 'to_surviving_owner' ? 'q_surviving' : ''; }\nreturn o;",
      "onUpdated": "inputData = inputData || {}; function nm(n, m) { n = n || {}; return [n.first_name, m, n.last_name].filter(function (x) { return !!x; }).join(' '); }\nfunction ln(a) { a = a || {}; var num = [a.unit_number, a.building_number].filter(function (x) { return !!x; }).join('-'); return [num, a.street_name].filter(function (x) { return !!x; }).join(' '); }\nvar d = inputData, o = {};\nvar person = d.kind === 'person', entity = d.kind === 'entity', joint = person && d.joint === 'yes';\nvar o1ins = person && d.t1 === 'same_as_insured', o2ins = joint && d.t2 === 'same_as_joint_insured';\nif (o1ins && !joint) { o.all_products = 'first_insured'; } else if (o1ins && o2ins) { o.life = 'both_insureds'; o.ci = 'first_insured'; } else if (person || entity) { o.all_products = 'other_named'; }\nfunction person_block(p, n, m, b, s, r, a, l, sin) { o[p + 'name'] = nm(n, m); o[p + 'birthdate'] = b || ''; o[p + 'sex'] = s || ''; o[p + 'relationship'] = r || '';\n  a = a || {}; o[p + 'address'] = ln(a); o[p + 'city'] = a.city || ''; o[p + 'province'] = a.state_province_code || ''; o[p + 'postal'] = a.postal_code || ''; o[p + 'location'] = l || ''; o[p + 'sin'] = sin || ''; }\nif (person && d.t1 === 'as_named') { person_block('o1_', d.n1, d.n1m, d.n1b, d.n1s, d.n1r, d.n1a, d.n1l, d.n1sin); }\nif (entity) { o.o1_name = d.ename || ''; var ea = d.ea || {}; o.o1_address = ln(ea); o.o1_city = ea.city || ''; o.o1_province = ea.state_province_code || '';\n  o.o1_postal = ea.postal_code || ''; o.o1_location = d.el || ''; o.o1_bn = d.ebn || ''; o.o1_neq = d.eneq || ''; }\nif (joint && d.t2 === 'as_named') { person_block('o2_', d.n2, d.n2m, d.n2b, d.n2s, d.n2r, d.n2a, d.n2l, d.n2sin); }\nif (d.sopt === 'as_indicated') { o.survivorship = d.snq === 'to_surviving_owner' ? 'nq_surviving' : d.snq === 'to_estate' ? 'nq_estate' : d.sq === 'to_estate' ? 'q_estate' : d.sq === 'to_surviving_owner' ? 'q_surviving' : ''; }\nreturn o;"
    }
  },
  {
    "id": "third_party-address_line",
    "type": "iframe_loader",
    "src": "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
    "height": "0px",
    "input_mapping": {
      "address": "third_party-address"
    },
    "meta_data": {
      "onRegistered": "inputData = inputData || {}; var a = inputData.address || {}; var num = [a.unit_number, a.building_number].filter(function (x) { return !!x; }).join('-'); var line = [num, a.street_name].filter(function (x) { return !!x; }).join(' '); return line || null;",
      "onUpdated": "inputData = inputData || {}; var a = inputData.address || {}; var num = [a.unit_number, a.building_number].filter(function (x) { return !!x; }).join('-'); var line = [num, a.street_name].filter(function (x) { return !!x; }).join(' '); return line || null;"
    }
  },
  {
    "id": "investor_2-employer_address_line",
    "type": "iframe_loader",
    "src": "https://mako-public.s3.ca-central-1.amazonaws.com/iframes/v/1/general_function.html",
    "height": "0px",
    "input_mapping": {
      "address": "investor_2-employer_address"
    },
    "meta_data": {
      "onRegistered": "inputData = inputData || {}; var a = inputData.address || {}; var num = [a.unit_number, a.building_number].filter(function (x) { return !!x; }).join('-'); var line = [num, a.street_name].filter(function (x) { return !!x; }).join(' '); return line || null;",
      "onUpdated": "inputData = inputData || {}; var a = inputData.address || {}; var num = [a.unit_number, a.building_number].filter(function (x) { return !!x; }).join('-'); var line = [num, a.street_name].filter(function (x) { return !!x; }).join(' '); return line || null;"
    }
  }
];

export default () =>
  FIELDS.flatMap((field) => (field.eim && field.eim.pipeline_association_label === "Investor 2" ? fromInsuredInvestors(field) : [field]));
