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
import insuranceFormRole from "../insurance_form_role/index.js";
import personIdentity from "../person_identity/index.js";
import contactInformation from "../contact_information/index.js";
import languageAndPresence from "../language_and_presence/index.js";
import residency from "../residency/index.js";
import employmentAndIncome from "../employment_and_income/index.js";
import financialProfile from "../financial_profile/index.js";
import ownershipDetails from "../ownership_details/index.js";
import taxResidency from "../tax_residency/index.js";
import entityInformation from "../entity_information/index.js";
import ownershipSuccession from "../ownership_succession/index.js";
import advisorConsent from "../advisor_consent/index.js";
import generalInformation from "../general_information/index.js";
import disabilityProfile from "../disability_profile/index.js";

const FRAGMENTS = {
  "local-fragments/person_identity": personIdentity,
  "local-fragments/contact_information": contactInformation,
  "local-fragments/language_and_presence": languageAndPresence,
  "local-fragments/residency": residency,
  "local-fragments/employment_and_income": employmentAndIncome,
  "local-fragments/financial_profile": financialProfile,
  "local-fragments/ownership_details": ownershipDetails,
  "local-fragments/tax_residency": taxResidency,
  "local-fragments/entity_information": entityInformation,
  "local-fragments/ownership_succession": ownershipSuccession,
  "local-fragments/advisor_consent": advisorConsent
};

// Field types that hold no answer of their own, so they're never locked.
const NOT_INPUTS = new Set(["form_paragraph", "form_note", "iframe_loader", "data_injector", "fragment_inclusion", "eim_sync_field", "multi_eim_sync_field"]);
const LIFE_EVENT = { "context.workflow_pathway": "life_event" };
const BENEFICIARY = ["beneficiary_death", "beneficiary_change"];
const anyEvent = (events) => ({ $or: events.map((e) => ({ [`context.life_event.${e}`]: e })) });
// Locked in the Life Event unless one of these events is being reported (it's what the event changes).
const lockedUnless = (events) => (events.length ? { $and: [LIFE_EVENT, ...events.map((e) => ({ [`context.life_event.${e}`]: { $ne: e } }))] } : LIFE_EVENT);

const ONBOARDING_PAGES = insuranceFormRole({ fragment_params: { role_key: "data_entry" } });

/**
 * One of the onboarding's pages, as it is there: same id, titles and fields, with each field reading the record
 * through its own eim. Answers the event doesn't change are locked: `lock` maps a fragment name to the disabled
 * condition for its fields (no entry: editable). `patch` adjusts single fields by id.
 */
// Questions about this signing, not the client: asked again every workflow, so never locked.
const PER_SIGNING = /-(translator|translator_name|translator_relationship)$/;
// Only saved answers (fields with their own eim) are locked; anything else can't be pulled in and is asked each time.
const lockable = (field) => !NOT_INPUTS.has(field.type) && Boolean(field.eim) && !PER_SIGNING.test(field.id);

const onboardingPage = (id, next, lock = {}, patch = {}) => {
  const { fields, next: _next, display_if: _display_if, ...page } = ONBOARDING_PAGES.find((p) => p.id === id);
  return {
    ...page,
    fields: fields.flatMap((inclusion) => {
      const disabled = lock[inclusion.fragment_name];
      return FRAGMENTS[inclusion.fragment_name]({ fragment_params: inclusion.fragment_params, display_if: inclusion.display_if }).map((field) => {
        const locked = disabled && lockable(field) ? { ...field, disabled } : field;
        return patch[field.id] ? { ...locked, ...patch[field.id] } : locked;
      });
    }),
    next
  };
};

/**
 * Single onboarding fields the reused pages' conditions read, from pages the Life Event doesn't include. Shown locked
 * on the policy review page (always reached), each reading the record through its own eim.
 */
const conditionFields = () => {
  const params = { prefix: "policy", pipeline: "Policy", eim_prefix: "policy", has_eim: true, required: true, draft: false, is_client: false };
  const pick = (fields, id) => ({ ...fields.find((f) => f.id === id), disabled: LIFE_EVENT });
  return [
    pick(generalInformation({ fragment_params: params }), "policy-insurance_type"),
    {
      ...pick(disabilityProfile({ fragment_params: { ...params, prefix: "investor_1", pipeline: "Investor 1", eim_prefix: "investor" } }), "policy-a8908_di_purposes"),
      // Asked on the onboarding's disability page, which only shows for 17-8908 with disability coverage.
      display_if: { $and: [{ "context.application_form": "17-8908" }, { "context.coverage.disability": "disability" }] }
    }
  ];
};

const jump = (id, events, page, next) => ({
  id,
  type: "jump",
  branches: [{ condition: anyEvent(events), next: page }, { next }]
});

export default ({ fragment_params }) => {
  const { role_key } = fragment_params;
  const is_client = role_key === "investor_1";
  const end = role_key === "data_entry" ? "life_event_review_page" : "investor_1_signing_location_page";
  const CONTACT = ["contact_change", "move", "leaving_canada"];
  const RESIDENCY = ["move", "leaving_canada"];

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
        },
        ...conditionFields()
      ],
      next: "identity_jump"
    },
    jump("identity_jump", [...CONTACT, ...BENEFICIARY], "investor_1_identity_page", "background_jump"),
    onboardingPage("investor_1_identity_page", "background_jump", {
      "local-fragments/person_identity": LIFE_EVENT,
      "local-fragments/contact_information": lockedUnless(CONTACT)
    }, {
      // The event's new name and marital status replace the ones on record (same EIM keys), shown locked.
      "investor_1-name": { binding: [{ condition: { "context.life_event.name_change": "name_change" }, copy_value: "investor_1-new_name" }] },
      "investor_1-middle_name": { binding: [{ condition: { "context.life_event.name_change": "name_change" }, copy_value: "investor_1-new_middle_name" }] },
      "investor_1-marital_status": { binding: [{ condition: { "investor_1-new_marital_status": { $truthy: true } }, copy_value: "investor_1-new_marital_status" }] }
    }),
    jump("background_jump", [...RESIDENCY, ...BENEFICIARY], "investor_1_background_page", "employment_jump"),
    onboardingPage("investor_1_background_page", "employment_jump", {
      "local-fragments/language_and_presence": LIFE_EVENT,
      "local-fragments/residency": lockedUnless(RESIDENCY)
    }),
    jump("employment_jump", ["employment_change", ...BENEFICIARY], "investor_1_employment_page", "ownership_jump"),
    onboardingPage("investor_1_employment_page", "ownership_jump", {
      "local-fragments/employment_and_income": lockedUnless(["employment_change"]),
      "local-fragments/financial_profile": lockedUnless(["employment_change"])
    }),
    jump("ownership_jump", BENEFICIARY, "ownership_page", end),
    onboardingPage("ownership_page", "beneficiaries_jump", Object.fromEntries([
      "local-fragments/ownership_details", "local-fragments/person_identity", "local-fragments/contact_information",
      "local-fragments/tax_residency", "local-fragments/financial_profile", "local-fragments/entity_information",
      "local-fragments/ownership_succession"
    ].map((name) => [name, LIFE_EVENT]))),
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
    onboardingPage("consents_page", end),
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
