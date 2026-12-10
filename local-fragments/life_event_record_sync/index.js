/**
 * The saved record values the Life Event still reads on the launch form. Everything else the documents print is
 * pulled by the roles' own pages (the onboarding's pages, reused), through each field's eim.
 *
 * - investor_2-email: the second insured's email, for the Investor 2 signing role. There is no Investor 2 picker, so
 *   it's read through the policy's "Second Insured" relationship (`<id>_saved`, from the second insured ID the
 *   onboarding saves on the policy) and, for older policies without it, through "Insured Investors" at positions 0
 *   and 1 (`<id>_pos0`, `<id>_pos1`). The field itself takes the saved second insured unless that's the client, then
 *   whichever position isn't the client (investor_2-investor_id_sync, on the launch form, decides the same way).
 * - joint_owner-type: read as context by the shared signing pages.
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
    "id": "investor_2-email",
    "type": "eim_sync_field",
    "eim": {
      "field_key": "investor-email",
      "primitive_type": "EIM::String",
      "pipeline_association_label": "Investor 2"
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
  }
];

export default () =>
  FIELDS.flatMap((field) => (field.eim && field.eim.pipeline_association_label === "Investor 2" ? fromInsuredInvestors(field) : [field]));
