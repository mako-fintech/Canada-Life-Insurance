/**
 * Medical history (17-8921 8.x, 17-8908 14.56 to 14.67, the back pain questionnaire and 14.83 to 14.86).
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
      id: `${prefix}-health_8_7_intro`,
      type: "form_paragraph",
      value: "Answer the following and for all yes answers, complete Details of your health history below. Have you ever been investigated or treated for, or had (or currently have) any known indication of disease or disorder of:",
      style: "background: #D5E8F9; padding: 8px; border-radius: 4px; border-left: 3px solid #2D8DE2; margin-bottom: 12px; display: inline-block; font-weight: bold; font-size: 14px;",
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            $not: {
              [`${prefix}-full_medical_exam`]: "yes"
            }
          }
        ]
      }
    },
    {
      id: `${prefix}-health_8_7_a`,
      type: "radio_group",
      eim: hasEim("health_8_7_a", fragment_params),
      title: "a) The heart, such as: • High blood pressure • Bypass or angioplasty • Abnormal ECG • Pacemaker • Chest pain • Shortness of breath • Angina • Irregular heart beat/palpitations • Heart attack • Heart murmur • Any other disease or disorder of the heart",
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
            "context.application_form": "17-8921"
          },
          {
            $not: {
              [`${prefix}-full_medical_exam`]: "yes"
            }
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-health_8_7_a` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-health_8_7_b`,
      type: "radio_group",
      eim: hasEim("health_8_7_b", fragment_params),
      title: "b) The blood vessels, such as: • Aneurysm • Arteriosclerosis • Stroke • Blood clot • Peripheral vascular disease • Transient ischemic attack (TIA) • Circulatory problems • Any other disease or disorder of the blood vessels",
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
            "context.application_form": "17-8921"
          },
          {
            $not: {
              [`${prefix}-full_medical_exam`]: "yes"
            }
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-health_8_7_b` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-health_8_7_c`,
      type: "radio_group",
      eim: hasEim("health_8_7_c", fragment_params),
      title: "c) The endocrine system, blood or glands, such as: • Diabetes • Gestational diabetes • Anemia • Abnormal blood sugar • Disease or disorder of the adrenal, pituitary or thyroid glands • Elevated (high) cholesterol or triglycerides • Any other disease or disorder of glands, blood or endocrine system",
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
            "context.application_form": "17-8921"
          },
          {
            $not: {
              [`${prefix}-full_medical_exam`]: "yes"
            }
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-health_8_7_c` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-health_8_7_d`,
      type: "radio_group",
      eim: hasEim("health_8_7_d", fragment_params),
      title: "d) The body, such as: • Cancer • Cyst • Polyp • Tumour • Growth, lesion, or lump of any type",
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
            "context.application_form": "17-8921"
          },
          {
            $not: {
              [`${prefix}-full_medical_exam`]: "yes"
            }
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-health_8_7_d` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-health_8_7_e`,
      type: "radio_group",
      eim: hasEim("health_8_7_e", fragment_params),
      title: "e) The skin, such as: • Psoriasis • Dysplastic nevus syndrome • Skin sores or ulcers • Abnormal Moles • Any other disease or disorder of the skin",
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
            "context.application_form": "17-8921"
          },
          {
            $not: {
              [`${prefix}-full_medical_exam`]: "yes"
            }
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-health_8_7_e` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-health_8_7_f`,
      type: "radio_group",
      eim: hasEim("health_8_7_f", fragment_params),
      title: "f) The brain or nervous system, such as: • Epilepsy • Loss of speech • Tremors • Numbness or tingling • Loss of sensation • Loss of balance • Alzheimer’s disease • Migraines • Motor neuron disease • Amyotrophic lateral sclerosis (ALS or Lou Gehrig’s disease) • Memory loss or impairment • Convulsions • Parkinson’s disease • Paralysis • Weakness of the extremities • Seizures • Headaches • Dizziness or fainting • Multiple sclerosis • Neuritis • Any other disease or disorder of the brain or nervous system",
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
            "context.application_form": "17-8921"
          },
          {
            $not: {
              [`${prefix}-full_medical_exam`]: "yes"
            }
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-health_8_7_f` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-health_8_7_g`,
      type: "radio_group",
      eim: hasEim("health_8_7_g", fragment_params),
      title: "g) The lungs or respiratory system, or disorders such as: • Asthma • Persistent cough or pleurisy • Chronic Bronchitis • Tuberculosis • Chronic obstructive pulmonary disease – COPD • Sarcoidosis • Sleep apnea or sleep disorder • Emphysema • Any other disease or disorder of the lungs or respiratory system",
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
            "context.application_form": "17-8921"
          },
          {
            $not: {
              [`${prefix}-full_medical_exam`]: "yes"
            }
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-health_8_7_g` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-health_8_7_h`,
      type: "radio_group",
      eim: hasEim("health_8_7_h", fragment_params),
      title: "h) The gastrointestinal or digestive tract, such as: • Ulcerative colitis • Recurrent indigestion • Rectal bleeding • Ulcers • Crohn’s disease • Any other disease or disorder of the mouth, throat or esophagus • Any other disease or disorder of the stomach, intestines or rectum",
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
            "context.application_form": "17-8921"
          },
          {
            $not: {
              [`${prefix}-full_medical_exam`]: "yes"
            }
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-health_8_7_h` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-health_8_7_i`,
      type: "radio_group",
      eim: hasEim("health_8_7_i", fragment_params),
      title: "i) Mental health, such as: • Anxiety • ADD / ADHD • Autism spectrum disorder • Depression • Attempted suicide • Bipolar disorder • Schizophrenia • Other psychological, behavioural, eating or emotional disorder • Developmentally/ intellectually disabled • Any other psychiatric disease or disorder",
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
            "context.application_form": "17-8921"
          },
          {
            $not: {
              [`${prefix}-full_medical_exam`]: "yes"
            }
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-health_8_7_i` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-health_8_7_j`,
      type: "radio_group",
      eim: hasEim("health_8_7_j", fragment_params),
      title: "j) The immune system, such as: • Acquired immunodeficiency syndrome (AIDS) or tested positive for HIV, the virus that causes AIDS • Lupus • Scleroderma • Any other disease or disorder of the immune system",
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
            "context.application_form": "17-8921"
          },
          {
            $not: {
              [`${prefix}-full_medical_exam`]: "yes"
            }
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-health_8_7_j` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-health_8_7_k`,
      type: "radio_group",
      eim: hasEim("health_8_7_k", fragment_params),
      title: "k) The ears, eyes, nose, or throat, such as: • Blindness • Deafness • Optic neuritis or other visual disturbance • Any other disease or disorder of the eyes, ears, nose, or throat",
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
            "context.application_form": "17-8921"
          },
          {
            $not: {
              [`${prefix}-full_medical_exam`]: "yes"
            }
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-health_8_7_k` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-health_8_7_l`,
      type: "radio_group",
      eim: hasEim("health_8_7_l", fragment_params),
      title: "l) The pancreas, gall bladder or liver, such as: • Cirrhosis of the liver • Pancreatitis • Hepatitis or hepatitis carrier • Jaundice • Any other disease or disorder of the pancreas, gall bladder or liver",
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
            "context.application_form": "17-8921"
          },
          {
            $not: {
              [`${prefix}-full_medical_exam`]: "yes"
            }
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-health_8_7_l` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-health_8_7_m`,
      type: "radio_group",
      eim: hasEim("health_8_7_m", fragment_params),
      title: "m) The kidney, bladder, breast or reproductive organs, such as: • Blood or protein in the urine • Nephritis • Abnormal pap or mammogram • Breast lump • Kidney stones • Venereal disease or other sexually transmitted infection • Elevated prostate specific antigen (PSA) • Any other disease or disorder of the kidney, bladder, prostate, breast or reproductive system",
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
            "context.application_form": "17-8921"
          },
          {
            $not: {
              [`${prefix}-full_medical_exam`]: "yes"
            }
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-health_8_7_m` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-health_8_7_n`,
      type: "radio_group",
      eim: hasEim("health_8_7_n", fragment_params),
      title: "n) The spine, back, neck, muscles or bones including soft tissue disorders or injuries, such as: • Chronic fatigue • Osteoarthritis • Chronic pain • Repetitive strain injury • Fibromyalgia • Rheumatoid arthritis • Conditions causing crippling, limited motion, or requiring adaptive devices • Any other disease or disorder of the back, muscles or bones including joints, neck and spine or a hip, knee, or other joint replacement",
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
            "context.application_form": "17-8921"
          },
          {
            $not: {
              [`${prefix}-full_medical_exam`]: "yes"
            }
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-health_8_7_n` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-health_8_8_intro`,
      type: "form_paragraph",
      value: "Answer the following and for all yes answers, complete Details of your health history below, unless you’ve already given us details elsewhere in this application.",
      style: "background: #D5E8F9; padding: 8px; border-radius: 4px; border-left: 3px solid #2D8DE2; margin-bottom: 12px; display: inline-block; font-weight: bold; font-size: 14px;",
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            $not: {
              [`${prefix}-full_medical_exam`]: "yes"
            }
          }
        ]
      }
    },
    {
      id: `${prefix}-health_8_8_a`,
      type: "radio_group",
      eim: hasEim("health_8_8_a", fragment_params),
      title: "a) In the past 3 months, have you undergone a medical or diagnostic test (other than a genetic test) for which you have not received the results?",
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
            "context.application_form": "17-8921"
          },
          {
            $not: {
              [`${prefix}-full_medical_exam`]: "yes"
            }
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-health_8_8_a` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-health_8_8_b`,
      type: "radio_group",
      eim: hasEim("health_8_8_b", fragment_params),
      title: "b) Are you currently scheduled for, or have you ever been advised to have, any test (other than a genetic test) or procedure that has not been completed?",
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
            "context.application_form": "17-8921"
          },
          {
            $not: {
              [`${prefix}-full_medical_exam`]: "yes"
            }
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-health_8_8_b` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-health_8_8_c`,
      type: "radio_group",
      eim: hasEim("health_8_8_c", fragment_params),
      title: "c) Other than for a regular annual checkup, are you currently scheduled for or have you been advised to return for a follow-up visit?",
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
            "context.application_form": "17-8921"
          },
          {
            $not: {
              [`${prefix}-full_medical_exam`]: "yes"
            }
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-health_8_8_c` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-health_8_8_d`,
      type: "radio_group",
      eim: hasEim("health_8_8_d", fragment_params),
      title: "d) Are you aware of any indications or complaints for which you have not yet consulted a healthcare provider or received treatment?",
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
            "context.application_form": "17-8921"
          },
          {
            $not: {
              [`${prefix}-full_medical_exam`]: "yes"
            }
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-health_8_8_d` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-health_8_9_intro`,
      type: "form_paragraph",
      value: "Answer the following and for all yes answers, complete Details of your health history below, unless you’ve already given us details elsewhere in this application. In the past 5 years:",
      style: "background: #D5E8F9; padding: 8px; border-radius: 4px; border-left: 3px solid #2D8DE2; margin-bottom: 12px; display: inline-block; font-weight: bold; font-size: 14px;",
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            $not: {
              [`${prefix}-full_medical_exam`]: "yes"
            }
          }
        ]
      }
    },
    {
      id: `${prefix}-health_8_9_a`,
      type: "radio_group",
      eim: hasEim("health_8_9_a", fragment_params),
      title: "a) Have you seen multiple healthcare providers, such as physician, chiropractor, psychologist or therapist?",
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
            "context.application_form": "17-8921"
          },
          {
            $not: {
              [`${prefix}-full_medical_exam`]: "yes"
            }
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-health_8_9_a` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-health_8_9_b`,
      type: "radio_group",
      eim: hasEim("health_8_9_b", fragment_params),
      title: "b) Have you had an illness, surgery, injury or disease not mentioned elsewhere in this application?",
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
            "context.application_form": "17-8921"
          },
          {
            $not: {
              [`${prefix}-full_medical_exam`]: "yes"
            }
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-health_8_9_b` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-health_8_9_c`,
      type: "radio_group",
      eim: hasEim("health_8_9_c", fragment_params),
      title: "c) Have you had any diagnostic tests (other than a genetic test) that were not part of a routine examination and are not mentioned elsewhere in this application, for example an electrocardiogram, mammogram, X-ray or blood test?",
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
            "context.application_form": "17-8921"
          },
          {
            $not: {
              [`${prefix}-full_medical_exam`]: "yes"
            }
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-health_8_9_c` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-health_8_9_d`,
      type: "radio_group",
      eim: hasEim("health_8_9_d", fragment_params),
      title: "d) Have you been a patient in a hospital, clinic, or other healthcare facility?",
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
            "context.application_form": "17-8921"
          },
          {
            $not: {
              [`${prefix}-full_medical_exam`]: "yes"
            }
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-health_8_9_d` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-health_8_9_e`,
      type: "radio_group",
      eim: hasEim("health_8_9_e", fragment_params),
      title: "e) Have you been absent from work or school for more than 15 days in a row for health reasons or injury?",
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
            "context.application_form": "17-8921"
          },
          {
            $not: {
              [`${prefix}-full_medical_exam`]: "yes"
            }
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-health_8_9_e` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-health_8_10_intro`,
      type: "form_paragraph",
      value: "Answer the following if you’re age 70 or older. For all yes answers, complete Details of your health history below, unless you’ve already given us details elsewhere in this application.",
      style: "background: #D5E8F9; padding: 8px; border-radius: 4px; border-left: 3px solid #2D8DE2; margin-bottom: 12px; display: inline-block; font-weight: bold; font-size: 14px;",
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                $not: {
                  [`${prefix}-full_medical_exam`]: "yes"
                }
              },
              {
                [`${prefix}-age_ifl`]: {
                  $gte: 70
                }
              }
            ]
          }
        ]
      }
    },
    {
      id: `${prefix}-health_8_10_a`,
      type: "radio_group",
      eim: hasEim("health_8_10_a", fragment_params),
      title: "a) In the past 3 years, have you fallen or been injured?",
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
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                $not: {
                  [`${prefix}-full_medical_exam`]: "yes"
                }
              },
              {
                [`${prefix}-age_ifl`]: {
                  $gte: 70
                }
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-health_8_10_a` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-health_8_10_b`,
      type: "radio_group",
      eim: hasEim("health_8_10_b", fragment_params),
      title: "b) Are you currently, or within the past 5 years, have you been unable to perform activities of daily living on your own, such as bathing, dressing, toileting, eating, transferring from bed to chair, or controlling bladder or bowel function?",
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
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                $not: {
                  [`${prefix}-full_medical_exam`]: "yes"
                }
              },
              {
                [`${prefix}-age_ifl`]: {
                  $gte: 70
                }
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-health_8_10_b` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-health_8_10_c`,
      type: "radio_group",
      eim: hasEim("health_8_10_c", fragment_params),
      title: "c) Are you currently, or within the past 5 years, have you received home care or adult care, or been confined to a home for the aged, nursing home or other institution, or recommended to receive any such care?",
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
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                $not: {
                  [`${prefix}-full_medical_exam`]: "yes"
                }
              },
              {
                [`${prefix}-age_ifl`]: {
                  $gte: 70
                }
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-health_8_10_c` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-health_8_10_d`,
      type: "radio_group",
      eim: hasEim("health_8_10_d", fragment_params),
      title: "d) Are you currently, or within the past 5 years, have you been a user of any medical equipment such as a respirator, oxygen device, walker, wheelchair, cane or any other type of mobility assistance?",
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
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                $not: {
                  [`${prefix}-full_medical_exam`]: "yes"
                }
              },
              {
                [`${prefix}-age_ifl`]: {
                  $gte: 70
                }
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-health_8_10_d` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-health_8_10_e`,
      type: "radio_group",
      eim: hasEim("health_8_10_e", fragment_params),
      title: "e) For physical or psychological reasons, do you currently need or use the help or supervision of another person to perform any of the following activities: driving, arranging transportation, using the telephone, managing finances, doing housework or laundry, shopping or meal preparation?",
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
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                $not: {
                  [`${prefix}-full_medical_exam`]: "yes"
                }
              },
              {
                [`${prefix}-age_ifl`]: {
                  $gte: 70
                }
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-health_8_10_e` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-health_details_intro`,
      type: "form_paragraph",
      value: "Details of your health history. If you answered yes to any questions above, provide details below. Don’t include annual physicals. If you’ve already told us about this in your last visit to a healthcare provider, you don’t have to give it to us again.",
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                $not: {
                  [`${prefix}-full_medical_exam`]: "yes"
                }
              },
              {
                $or: [
                  {
                    [`${prefix}-health_8_7_a`]: "yes"
                  },
                  {
                    [`${prefix}-health_8_7_b`]: "yes"
                  },
                  {
                    [`${prefix}-health_8_7_c`]: "yes"
                  },
                  {
                    [`${prefix}-health_8_7_d`]: "yes"
                  },
                  {
                    [`${prefix}-health_8_7_e`]: "yes"
                  },
                  {
                    [`${prefix}-health_8_7_f`]: "yes"
                  },
                  {
                    [`${prefix}-health_8_7_g`]: "yes"
                  },
                  {
                    [`${prefix}-health_8_7_h`]: "yes"
                  },
                  {
                    [`${prefix}-health_8_7_i`]: "yes"
                  },
                  {
                    [`${prefix}-health_8_7_j`]: "yes"
                  },
                  {
                    [`${prefix}-health_8_7_k`]: "yes"
                  },
                  {
                    [`${prefix}-health_8_7_l`]: "yes"
                  },
                  {
                    [`${prefix}-health_8_7_m`]: "yes"
                  },
                  {
                    [`${prefix}-health_8_7_n`]: "yes"
                  },
                  {
                    [`${prefix}-health_8_8_a`]: "yes"
                  },
                  {
                    [`${prefix}-health_8_8_b`]: "yes"
                  },
                  {
                    [`${prefix}-health_8_8_c`]: "yes"
                  },
                  {
                    [`${prefix}-health_8_8_d`]: "yes"
                  },
                  {
                    [`${prefix}-health_8_9_a`]: "yes"
                  },
                  {
                    [`${prefix}-health_8_9_b`]: "yes"
                  },
                  {
                    [`${prefix}-health_8_9_c`]: "yes"
                  },
                  {
                    [`${prefix}-health_8_9_d`]: "yes"
                  },
                  {
                    [`${prefix}-health_8_9_e`]: "yes"
                  },
                  {
                    [`${prefix}-health_8_10_a`]: "yes"
                  },
                  {
                    [`${prefix}-health_8_10_b`]: "yes"
                  },
                  {
                    [`${prefix}-health_8_10_c`]: "yes"
                  },
                  {
                    [`${prefix}-health_8_10_d`]: "yes"
                  },
                  {
                    [`${prefix}-health_8_10_e`]: "yes"
                  }
                ]
              }
            ]
          }
        ]
      }
    },
    {
      id: `${prefix}-health_details`,
      type: "multi_sub_form",
      title: "Health history details",
      max: 3,
      button_text: "Add details",
      remove_text: "Remove",
      fields: [
        {
          id: "question",
          type: "free_text_field",
          eim: hasEim("health_details_question", fragment_params),
          label: "Question answered yes to (for example 8.7 a)",
          required: required,
          errors: {
            field_required: "Required"
          },
          max_length: 9
        },
        {
          id: "provider",
          type: "radio_group",
          eim: hasEim("health_details_provider", fragment_params),
          title: "Name and address of healthcare provider",
          options: [
            {
              value: "same_as_8_1",
              label: "Same as my regular healthcare provider"
            },
            {
              value: "as_below",
              label: "As indicated below"
            }
          ],
          required: required,
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "provider_details",
          type: "free_text_field",
          eim: hasEim("health_details_provider_details", fragment_params),
          label: "Name and address of healthcare provider",
          required: required,
          display_if: {
            [`${prefix}-health_details.$.provider`]: "as_below"
          },
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "description",
          type: "long_form_free_text_field",
          eim: hasEim("health_details_description", fragment_params),
          label: "Describe the: 1. Condition or symptoms, 2. When the symptoms first occurred, 3. The tests, results, and treatment",
          required: required,
          errors: {
            field_required: "Required"
          }
        }
      ],
      required: required,
      errors: {
        field_required: "Required",
        generic_error: "Check the rows above"
      },
      display_if: {
        $and: [
          {
            "context.application_form": "17-8921"
          },
          {
            $and: [
              {
                $not: {
                  [`${prefix}-full_medical_exam`]: "yes"
                }
              },
              {
                $or: [
                  {
                    [`${prefix}-health_8_7_a`]: "yes"
                  },
                  {
                    [`${prefix}-health_8_7_b`]: "yes"
                  },
                  {
                    [`${prefix}-health_8_7_c`]: "yes"
                  },
                  {
                    [`${prefix}-health_8_7_d`]: "yes"
                  },
                  {
                    [`${prefix}-health_8_7_e`]: "yes"
                  },
                  {
                    [`${prefix}-health_8_7_f`]: "yes"
                  },
                  {
                    [`${prefix}-health_8_7_g`]: "yes"
                  },
                  {
                    [`${prefix}-health_8_7_h`]: "yes"
                  },
                  {
                    [`${prefix}-health_8_7_i`]: "yes"
                  },
                  {
                    [`${prefix}-health_8_7_j`]: "yes"
                  },
                  {
                    [`${prefix}-health_8_7_k`]: "yes"
                  },
                  {
                    [`${prefix}-health_8_7_l`]: "yes"
                  },
                  {
                    [`${prefix}-health_8_7_m`]: "yes"
                  },
                  {
                    [`${prefix}-health_8_7_n`]: "yes"
                  },
                  {
                    [`${prefix}-health_8_8_a`]: "yes"
                  },
                  {
                    [`${prefix}-health_8_8_b`]: "yes"
                  },
                  {
                    [`${prefix}-health_8_8_c`]: "yes"
                  },
                  {
                    [`${prefix}-health_8_8_d`]: "yes"
                  },
                  {
                    [`${prefix}-health_8_9_a`]: "yes"
                  },
                  {
                    [`${prefix}-health_8_9_b`]: "yes"
                  },
                  {
                    [`${prefix}-health_8_9_c`]: "yes"
                  },
                  {
                    [`${prefix}-health_8_9_d`]: "yes"
                  },
                  {
                    [`${prefix}-health_8_9_e`]: "yes"
                  },
                  {
                    [`${prefix}-health_8_10_a`]: "yes"
                  },
                  {
                    [`${prefix}-health_8_10_b`]: "yes"
                  },
                  {
                    [`${prefix}-health_8_10_c`]: "yes"
                  },
                  {
                    [`${prefix}-health_8_10_d`]: "yes"
                  },
                  {
                    [`${prefix}-health_8_10_e`]: "yes"
                  }
                ]
              }
            ]
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-health_details` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_56_1`,
      type: "radio_group",
      eim: hasEim("a8908_14_56_1", fragment_params),
      title: "14.56 to 14.59, 14.62 to 14.82. Always complete 14.60 (14.61, as required), 14.83 to 14.86",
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
            "context.application_form": "17-8908"
          },
          {
            $not: {
              [`${prefix}-a8908_14_55`]: "yes"
            }
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_56_1` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_56_2`,
      type: "radio_group",
      eim: hasEim("a8908_14_56_2", fragment_params),
      title: "If yes, have you been treated by medication and/or diet, or been advised to seek treatment?",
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
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                $not: {
                  [`${prefix}-a8908_14_55`]: "yes"
                }
              },
              {
                [`${prefix}-a8908_14_56_1`]: "yes"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_56_2` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_56_2_details`,
      type: "free_text_field",
      eim: hasEim("a8908_14_56_2_details", fragment_params),
      label: "If yes, provide date(s) and details",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                $not: {
                  [`${prefix}-a8908_14_55`]: "yes"
                }
              },
              {
                [`${prefix}-a8908_14_56_2`]: "yes"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 67,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_56_2_details` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_57_a`,
      type: "radio_group",
      eim: hasEim("a8908_14_57_a", fragment_params),
      title: "a) The heart, such as: • High blood pressure • Heart murmur • Irregular heart beat • Abnormal ECG • Pacemaker • Bypass or angioplasty • Heart attack • Shortness of breath • Angina • Chest pain • Any other disease or disorder of the heart",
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
            "context.application_form": "17-8908"
          },
          {
            $not: {
              [`${prefix}-a8908_14_55`]: "yes"
            }
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_57_a` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_57_b`,
      type: "radio_group",
      eim: hasEim("a8908_14_57_b", fragment_params),
      title: "b) The blood vessels, such as: • Aneurysm • Stroke • Arteriosclerosis • Transient ischemic attack (TIA) • Peripheral vascular disease • Blood clot • Circulatory problems • Swollen ankles • Any other disease or disorder of the blood vessels",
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
            "context.application_form": "17-8908"
          },
          {
            $not: {
              [`${prefix}-a8908_14_55`]: "yes"
            }
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_57_b` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_57_c`,
      type: "radio_group",
      eim: hasEim("a8908_14_57_c", fragment_params),
      title: "c) The endocrine system, blood or glands, such as: • Diabetes • Gestational diabetes • Abnormal blood sugar • Anemia • Enlarged lymph glands • Disease or disorder of the adrenal, pituitary or thyroid glands • Any other disease or disorder of the glands, blood or endocrine system",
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
            "context.application_form": "17-8908"
          },
          {
            $not: {
              [`${prefix}-a8908_14_55`]: "yes"
            }
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_57_c` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_57_d`,
      type: "radio_group",
      eim: hasEim("a8908_14_57_d", fragment_params),
      title: "d) Cancer, cyst, polyp, tumour, growth, lesion or lump of any type?",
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
            "context.application_form": "17-8908"
          },
          {
            $not: {
              [`${prefix}-a8908_14_55`]: "yes"
            }
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_57_d` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_57_e`,
      type: "radio_group",
      eim: hasEim("a8908_14_57_e", fragment_params),
      title: "e) The skin, such as: • Dermatitis • Keratosis • Moles • Psoriasis • Dysplastic nevus syndrome • Skin sores or ulcers • Any other disease or disorder of the skin",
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
            "context.application_form": "17-8908"
          },
          {
            $not: {
              [`${prefix}-a8908_14_55`]: "yes"
            }
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_57_e` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_57_f`,
      type: "radio_group",
      eim: hasEim("a8908_14_57_f", fragment_params),
      title: "f) The brain or nervous system, such as: • Epilepsy • Seizures • Convulsions • Tremors • Dizziness or fainting • Paralysis • Loss of sensation • Weakness of the extremities • Loss of balance • Loss of speech • Headaches • Migraines • Numbness or tingling • Multiple sclerosis • Motor neuron disease • Neuritis • Memory loss or impairment • Alzheimer’s disease • Parkinson’s disease • Amyotrophic lateral sclerosis (ALS or Lou Gehrig’s disease) • Any other disease or disorder of the brain or nervous system",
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
            "context.application_form": "17-8908"
          },
          {
            $not: {
              [`${prefix}-a8908_14_55`]: "yes"
            }
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_57_f` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_57_g`,
      type: "radio_group",
      eim: hasEim("a8908_14_57_g", fragment_params),
      title: "g) The lungs or respiratory disease or disorder, such as: • Chronic bronchitis • Persistent cough or pleurisy • Chronic obstructive pulmonary disease (COPD) • Asthma • Emphysema • Tuberculosis • Blood spitting • Sleep apnea or other sleep disorder • Sarcoidosis • Any other disease or disorder of the lungs or respiratory system",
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
            "context.application_form": "17-8908"
          },
          {
            $not: {
              [`${prefix}-a8908_14_55`]: "yes"
            }
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_57_g` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_57_h`,
      type: "radio_group",
      eim: hasEim("a8908_14_57_h", fragment_params),
      title: "h) The gastrointestinal or digestive tract, such as: • Ulcerative colitis • Recurrent indigestion • Rectal bleeding • Crohn’s disease • Ulcers • Hernia • Any disease or disorder of the mouth, throat or esophagus • Any other disease or disorder of the stomach, intestines or rectum",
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
            "context.application_form": "17-8908"
          },
          {
            $not: {
              [`${prefix}-a8908_14_55`]: "yes"
            }
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_57_h` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_57_i`,
      type: "radio_group",
      eim: hasEim("a8908_14_57_i", fragment_params),
      title: "i) Mental health, such as: • Nervous or mental disorder • Burnout or stress • Schizophrenia • Anxiety or depression • Bipolar disorder • Other psychological, behavioural, eating or emotional disorder • Developmentally disabled • Any other psychiatric disease or disorder",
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
            "context.application_form": "17-8908"
          },
          {
            $not: {
              [`${prefix}-a8908_14_55`]: "yes"
            }
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_57_i` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_57_j`,
      type: "radio_group",
      eim: hasEim("a8908_14_57_j", fragment_params),
      title: "j) The immune system, such as: • Acquired immunodeficiency syndrome (AIDS) or tested positive for HIV, the virus that causes AIDS • Lupus • Scleroderma • Any other disease or disorder of the immune system",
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
            "context.application_form": "17-8908"
          },
          {
            $not: {
              [`${prefix}-a8908_14_55`]: "yes"
            }
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_57_j` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_57_k`,
      type: "radio_group",
      eim: hasEim("a8908_14_57_k", fragment_params),
      title: "k) The ears, eyes, nose, or throat, such as: • Deafness • Blindness • Optic neuritis or other visual disturbance • Allergies • Any other disease or disorder of the eyes, ears, nose, or throat",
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
            "context.application_form": "17-8908"
          },
          {
            $not: {
              [`${prefix}-a8908_14_55`]: "yes"
            }
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_57_k` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_57_l`,
      type: "radio_group",
      eim: hasEim("a8908_14_57_l", fragment_params),
      title: "l) The pancreas, gall bladder or liver, such as: • Pancreatitis • Gall stones • Jaundice • Hepatitis or hepatitis carrier • Cirrhosis of the liver • Any other disease or disorder of the pancreas, gall bladder or liver",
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
            "context.application_form": "17-8908"
          },
          {
            $not: {
              [`${prefix}-a8908_14_55`]: "yes"
            }
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_57_l` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_57_m`,
      type: "radio_group",
      eim: hasEim("a8908_14_57_m", fragment_params),
      title: "m) The kidney, bladder, breast or reproductive organs, such as: • Sugar, albumin, pus or blood in the urine • Nephritis • Abnormal pap or mammogram • Elevated prostate specific antigen (PSA) • Breast lump • Venereal disease or other sexually transmitted infection • Kidney stones • Any other disease or disorder of the kidney, bladder, prostate, breast or reproductive organs",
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
            "context.application_form": "17-8908"
          },
          {
            $not: {
              [`${prefix}-a8908_14_55`]: "yes"
            }
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_57_m` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_57_n`,
      type: "radio_group",
      eim: hasEim("a8908_14_57_n", fragment_params),
      title: "n) The spine, back, neck, muscles or bones including soft tissue disorders or injuries, such as: • Fibromyalgia • Chronic fatigue • Chronic pain • Polio • Osteoarthritis • Rheumatoid arthritis • Repetitive strain injury • Conditions causing crippling, limited motion, or requiring adaptive devices • Any other disease or disorder of the back, muscles or bones including joints, neck and spine or a hip, knee, or other joint replacement",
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
            "context.application_form": "17-8908"
          },
          {
            $not: {
              [`${prefix}-a8908_14_55`]: "yes"
            }
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_57_n` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_58`,
      type: "radio_group",
      eim: hasEim("a8908_14_58", fragment_params),
      title: "Have you ever received treatment or counselling or had any time off work for any disease or disorder listed above?",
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
            "context.application_form": "17-8908"
          },
          {
            $not: {
              [`${prefix}-a8908_14_55`]: "yes"
            }
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_58` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_details_14_59`,
      type: "multi_sub_form",
      title: "Details for yes answers above",
      max: 4,
      button_text: "Add a row",
      remove_text: "Remove",
      fields: [
        {
          id: "question_number",
          type: "free_text_field",
          eim: hasEim("a8908_details_14_59_question_number", fragment_params),
          label: "Question number",
          required: required,
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "conditions_symptoms_duration",
          type: "free_text_field",
          eim: hasEim("a8908_details_14_59_conditions_symptoms_duration", fragment_params),
          label: "Conditions/symptoms, duration, tests, results and treatment",
          required: required,
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "date_month_year",
          type: "free_text_field",
          eim: hasEim("a8908_details_14_59_date_month_year", fragment_params),
          label: "Date (month/year)",
          mask: "##/####",
          required: required,
          errors: {
            invalid_value: "Enter a valid value",
            field_required: "Required"
          }
        },
        {
          id: "name_and_address",
          type: "free_text_field",
          eim: hasEim("a8908_details_14_59_name_and_address", fragment_params),
          label: "Name and address of healthcare provider, clinic and/or hospital",
          required: required,
          errors: {
            field_required: "Required"
          }
        }
      ],
      required: required,
      errors: {
        field_required: "Required",
        generic_error: "Check the rows above"
      },
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                $not: {
                  [`${prefix}-a8908_14_55`]: "yes"
                }
              },
              {
                $or: [
                  {
                    [`${prefix}-a8908_14_56_1`]: "yes"
                  },
                  {
                    [`${prefix}-a8908_14_56_2`]: "yes"
                  },
                  {
                    [`${prefix}-a8908_14_57_a`]: "yes"
                  },
                  {
                    [`${prefix}-a8908_14_57_b`]: "yes"
                  },
                  {
                    [`${prefix}-a8908_14_57_c`]: "yes"
                  },
                  {
                    [`${prefix}-a8908_14_57_d`]: "yes"
                  },
                  {
                    [`${prefix}-a8908_14_57_e`]: "yes"
                  },
                  {
                    [`${prefix}-a8908_14_57_f`]: "yes"
                  },
                  {
                    [`${prefix}-a8908_14_57_g`]: "yes"
                  },
                  {
                    [`${prefix}-a8908_14_57_h`]: "yes"
                  },
                  {
                    [`${prefix}-a8908_14_57_i`]: "yes"
                  },
                  {
                    [`${prefix}-a8908_14_57_j`]: "yes"
                  },
                  {
                    [`${prefix}-a8908_14_57_k`]: "yes"
                  },
                  {
                    [`${prefix}-a8908_14_57_l`]: "yes"
                  },
                  {
                    [`${prefix}-a8908_14_57_m`]: "yes"
                  },
                  {
                    [`${prefix}-a8908_14_57_n`]: "yes"
                  },
                  {
                    [`${prefix}-a8908_14_58`]: "yes"
                  }
                ]
              }
            ]
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_details_14_59` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $not: {
              [`${prefix}-a8908_14_55`]: "yes"
            }
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      id: `${prefix}-a8908_14_62_a`,
      options: [
        {
          label: "Yes",
          value: "yes"
        },
        {
          label: "No",
          value: "no"
        }
      ],
      required: required,
      title: "a) Within the past 3 months, have you undergone a medical or diagnostic test (other than a genetic test) for which you have not received the results?",
      type: "radio_group",
      eim: hasEim("a8908_14_62_a", fragment_params),
      should_compile: is_joint_insured,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_62_a` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_62_1`,
      type: "radio_group",
      eim: hasEim("a8908_14_62_1", fragment_params),
      title: "which you have not received the results?",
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
            "context.application_form": "17-8908"
          },
          {
            $not: {
              [`${prefix}-a8908_14_55`]: "yes"
            }
          }
        ]
      },
      should_compile: !is_joint_insured,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_62_1` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_62_b`,
      type: "radio_group",
      eim: hasEim("a8908_14_62_b", fragment_params),
      title: "b) Are you currently scheduled for, or have you ever been advised to have, any testing (other than a genetic test) or procedure that has not been completed?",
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
            "context.application_form": "17-8908"
          },
          {
            $not: {
              [`${prefix}-a8908_14_55`]: "yes"
            }
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_62_b` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_62_c`,
      type: "radio_group",
      eim: hasEim("a8908_14_62_c", fragment_params),
      title: "c) Other than for a regular annual checkup, are you currently scheduled for or have you been advised to return for a follow- up visit?",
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
            "context.application_form": "17-8908"
          },
          {
            $not: {
              [`${prefix}-a8908_14_55`]: "yes"
            }
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_62_c` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_63_a`,
      type: "radio_group",
      eim: hasEim("a8908_14_63_a", fragment_params),
      title: "a) Had a check-up, illness, surgery, injury or disease not mentioned elsewhere in this application?",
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
            "context.application_form": "17-8908"
          },
          {
            $not: {
              [`${prefix}-a8908_14_55`]: "yes"
            }
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_63_a` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_63_b`,
      type: "radio_group",
      eim: hasEim("a8908_14_63_b", fragment_params),
      title: "b) Had a consultation with a healthcare provider, chiropractor, psychologist or therapist not mentioned elsewhere in this application? If chiropractor, also complete the Back pain questionnaire.",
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
            "context.application_form": "17-8908"
          },
          {
            $not: {
              [`${prefix}-a8908_14_55`]: "yes"
            }
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_63_b` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_63_c`,
      type: "radio_group",
      eim: hasEim("a8908_14_63_c", fragment_params),
      title: "c) Had an electrocardiogram, X-ray, blood test or other diagnostic tests (other than a genetic test) not part of a routine examination and not mentioned elsewhere in this application?",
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
            "context.application_form": "17-8908"
          },
          {
            $not: {
              [`${prefix}-a8908_14_55`]: "yes"
            }
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_63_c` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_63_d`,
      type: "radio_group",
      eim: hasEim("a8908_14_63_d", fragment_params),
      title: "d) Been a patient in a hospital, clinic, or other healthcare facility not mentioned elsewhere in this application?",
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
            "context.application_form": "17-8908"
          },
          {
            $not: {
              [`${prefix}-a8908_14_55`]: "yes"
            }
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_63_d` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_64`,
      type: "radio_group",
      eim: hasEim("a8908_14_64", fragment_params),
      title: "Are you aware of any signs, symptoms or complaints for which you have not yet consulted a healthcare provider or received treatment?",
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
            "context.application_form": "17-8908"
          },
          {
            $not: {
              [`${prefix}-a8908_14_55`]: "yes"
            }
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_64` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_65`,
      type: "radio_group",
      eim: hasEim("a8908_14_65", fragment_params),
      title: "Have you consulted with more than one healthcare provider or clinic in the past 5 years?",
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
            "context.application_form": "17-8908"
          },
          {
            $not: {
              [`${prefix}-a8908_14_55`]: "yes"
            }
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_65` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_66`,
      type: "radio_group",
      eim: hasEim("a8908_14_66", fragment_params),
      title: "Are you currently, or within the past 5 years, have you been absent from work for more than 15 consecutive days for health reasons or injury?",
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
            "context.application_form": "17-8908"
          },
          {
            $not: {
              [`${prefix}-a8908_14_55`]: "yes"
            }
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_66` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_66_details`,
      type: "free_text_field",
      eim: hasEim("a8908_14_66_details", fragment_params),
      label: "If yes, provide reason, date(s) and duration",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                $not: {
                  [`${prefix}-a8908_14_55`]: "yes"
                }
              },
              {
                [`${prefix}-a8908_14_66`]: "yes"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 75,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_66_details` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      button_text: "Add a row",
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                $not: {
                  [`${prefix}-a8908_14_55`]: "yes"
                }
              },
              {
                $or: [
                  {
                    [`${prefix}-a8908_14_62_a`]: "yes"
                  },
                  {
                    [`${prefix}-a8908_14_62_b`]: "yes"
                  },
                  {
                    [`${prefix}-a8908_14_62_c`]: "yes"
                  },
                  {
                    [`${prefix}-a8908_14_63_a`]: "yes"
                  },
                  {
                    [`${prefix}-a8908_14_63_b`]: "yes"
                  },
                  {
                    [`${prefix}-a8908_14_63_c`]: "yes"
                  },
                  {
                    [`${prefix}-a8908_14_63_d`]: "yes"
                  },
                  {
                    [`${prefix}-a8908_14_64`]: "yes"
                  },
                  {
                    [`${prefix}-a8908_14_65`]: "yes"
                  },
                  {
                    [`${prefix}-a8908_14_66`]: "yes"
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
      fields: [
        {
          errors: {
            field_required: "Required"
          },
          id: "question_number",
          label: "Question number",
          required: required,
          type: "free_text_field",
          eim: hasEim("a8908_details_14_67_question_number", fragment_params),
        },
        {
          errors: {
            field_required: "Required"
          },
          id: "conditions_symptoms_duration",
          label: "Conditions/symptoms, duration, tests, results and treatment",
          required: required,
          type: "free_text_field",
          eim: hasEim("a8908_details_14_67_conditions_symptoms_duration", fragment_params),
        },
        {
          errors: {
            field_required: "Required",
            invalid_value: "Enter a valid value"
          },
          id: "date_month_year",
          label: "Date (month/year)",
          mask: "##/####",
          required: required,
          type: "free_text_field",
          eim: hasEim("a8908_details_14_67_date_month_year", fragment_params),
        },
        {
          errors: {
            field_required: "Required"
          },
          id: "name_and_address",
          label: "Name and address of healthcare provider, clinic and/or hospital",
          required: required,
          type: "free_text_field",
          eim: hasEim("a8908_details_14_67_name_and_address", fragment_params),
        }
      ],
      id: `${prefix}-a8908_details_14_67`,
      max: 6,
      remove_text: "Remove",
      required: required,
      title: "Details for yes answers above",
      type: "multi_sub_form",
      should_compile: is_joint_insured,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_details_14_67` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_details_14_67`,
      type: "multi_sub_form",
      title: "Details for yes answers above",
      max: 6,
      button_text: "Add a row",
      remove_text: "Remove",
      fields: [
        {
          id: "question_number",
          type: "free_text_field",
          eim: hasEim("a8908_details_14_67_question_number", fragment_params),
          label: "Question number",
          required: required,
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "conditions_symptoms_duration",
          type: "free_text_field",
          eim: hasEim("a8908_details_14_67_conditions_symptoms_duration", fragment_params),
          label: "Conditions/symptoms, duration, tests, results and treatment",
          required: required,
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "date_month_year",
          type: "free_text_field",
          eim: hasEim("a8908_details_14_67_date_month_year", fragment_params),
          label: "Date (month/year)",
          mask: "##/####",
          required: required,
          errors: {
            invalid_value: "Enter a valid value",
            field_required: "Required"
          }
        },
        {
          id: "name_and_address",
          type: "free_text_field",
          eim: hasEim("a8908_details_14_67_name_and_address", fragment_params),
          label: "Name and address of healthcare provider, clinic and/or hospital",
          required: required,
          errors: {
            field_required: "Required"
          }
        }
      ],
      required: required,
      errors: {
        field_required: "Required",
        generic_error: "Check the rows above"
      },
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                $not: {
                  [`${prefix}-a8908_14_55`]: "yes"
                }
              },
              {
                $or: [
                  {
                    [`${prefix}-a8908_14_62_1`]: "yes"
                  },
                  {
                    [`${prefix}-a8908_14_62_b`]: "yes"
                  },
                  {
                    [`${prefix}-a8908_14_62_c`]: "yes"
                  },
                  {
                    [`${prefix}-a8908_14_63_a`]: "yes"
                  },
                  {
                    [`${prefix}-a8908_14_63_b`]: "yes"
                  },
                  {
                    [`${prefix}-a8908_14_63_c`]: "yes"
                  },
                  {
                    [`${prefix}-a8908_14_63_d`]: "yes"
                  },
                  {
                    [`${prefix}-a8908_14_64`]: "yes"
                  },
                  {
                    [`${prefix}-a8908_14_65`]: "yes"
                  },
                  {
                    [`${prefix}-a8908_14_66`]: "yes"
                  }
                ]
              }
            ]
          }
        ]
      },
      should_compile: !is_joint_insured,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_details_14_67` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_back_heading`,
      type: "form_paragraph",
      value: "Back pain questionnaire, because you answered yes to a disorder of the back.",
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                $not: {
                  [`${prefix}-a8908_14_55`]: "yes"
                }
              },
              {
                $or: [
                  {
                    [`${prefix}-a8908_14_57_m`]: "yes"
                  },
                  {
                    [`${prefix}-a8908_14_57_n`]: "yes"
                  }
                ]
              }
            ]
          }
        ]
      }
    },
    {
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                $not: {
                  [`${prefix}-a8908_14_55`]: "yes"
                }
              },
              {
                $or: [
                  {
                    [`${prefix}-a8908_14_57_m`]: "yes"
                  },
                  {
                    [`${prefix}-a8908_14_57_n`]: "yes"
                  }
                ]
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      id: `${prefix}-a8908_14_72_second_insured_month`,
      label: "Second insured: Month",
      max_length: 6,
      required: required,
      type: "free_text_field",
      eim: hasEim("a8908_14_72_second_insured_month", fragment_params),
      should_compile: is_joint_insured,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_72_second_insured_month` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_72_first_insured_month`,
      type: "free_text_field",
      eim: hasEim("a8908_14_72_first_insured_month", fragment_params),
      label: "First insured: Month",
      required: required,
      errors: {
        field_required: "Required"
      },
      max_length: 6,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                $not: {
                  [`${prefix}-a8908_14_55`]: "yes"
                }
              },
              {
                $or: [
                  {
                    [`${prefix}-a8908_14_57_m`]: "yes"
                  },
                  {
                    [`${prefix}-a8908_14_57_n`]: "yes"
                  }
                ]
              }
            ]
          }
        ]
      },
      should_compile: !is_joint_insured,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_72_first_insured_month` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_72_year`,
      type: "free_text_field",
      eim: hasEim("a8908_14_72_year", fragment_params),
      label: "Year",
      required: required,
      errors: {
        field_required: "Required"
      },
      max_length: 6,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                $not: {
                  [`${prefix}-a8908_14_55`]: "yes"
                }
              },
              {
                $or: [
                  {
                    [`${prefix}-a8908_14_57_m`]: "yes"
                  },
                  {
                    [`${prefix}-a8908_14_57_n`]: "yes"
                  }
                ]
              }
            ]
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_72_year` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_72_duration_of_discomfort`,
      type: "free_text_field",
      eim: hasEim("a8908_14_72_duration_of_discomfort", fragment_params),
      label: "Duration of discomfort",
      required: required,
      errors: {
        field_required: "Required"
      },
      max_length: 32,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                $not: {
                  [`${prefix}-a8908_14_55`]: "yes"
                }
              },
              {
                $or: [
                  {
                    [`${prefix}-a8908_14_57_m`]: "yes"
                  },
                  {
                    [`${prefix}-a8908_14_57_n`]: "yes"
                  }
                ]
              }
            ]
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_72_duration_of_discomfort` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                $not: {
                  [`${prefix}-a8908_14_55`]: "yes"
                }
              },
              {
                $or: [
                  {
                    [`${prefix}-a8908_14_57_m`]: "yes"
                  },
                  {
                    [`${prefix}-a8908_14_57_n`]: "yes"
                  }
                ]
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      id: `${prefix}-a8908_14_73_second_insured_month`,
      label: "Second insured: Month",
      max_length: 6,
      required: required,
      type: "free_text_field",
      eim: hasEim("a8908_14_73_second_insured_month", fragment_params),
      should_compile: is_joint_insured,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_73_second_insured_month` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_73_first_insured_month`,
      type: "free_text_field",
      eim: hasEim("a8908_14_73_first_insured_month", fragment_params),
      label: "First insured: Month",
      required: required,
      errors: {
        field_required: "Required"
      },
      max_length: 6,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                $not: {
                  [`${prefix}-a8908_14_55`]: "yes"
                }
              },
              {
                $or: [
                  {
                    [`${prefix}-a8908_14_57_m`]: "yes"
                  },
                  {
                    [`${prefix}-a8908_14_57_n`]: "yes"
                  }
                ]
              }
            ]
          }
        ]
      },
      should_compile: !is_joint_insured,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_73_first_insured_month` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_73_year`,
      type: "free_text_field",
      eim: hasEim("a8908_14_73_year", fragment_params),
      label: "Year",
      required: required,
      errors: {
        field_required: "Required"
      },
      max_length: 6,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                $not: {
                  [`${prefix}-a8908_14_55`]: "yes"
                }
              },
              {
                $or: [
                  {
                    [`${prefix}-a8908_14_57_m`]: "yes"
                  },
                  {
                    [`${prefix}-a8908_14_57_n`]: "yes"
                  }
                ]
              }
            ]
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_73_year` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_73_duration_of_discomfort`,
      type: "free_text_field",
      eim: hasEim("a8908_14_73_duration_of_discomfort", fragment_params),
      label: "Duration of discomfort",
      required: required,
      errors: {
        field_required: "Required"
      },
      max_length: 32,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                $not: {
                  [`${prefix}-a8908_14_55`]: "yes"
                }
              },
              {
                $or: [
                  {
                    [`${prefix}-a8908_14_57_m`]: "yes"
                  },
                  {
                    [`${prefix}-a8908_14_57_n`]: "yes"
                  }
                ]
              }
            ]
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_73_duration_of_discomfort` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                $not: {
                  [`${prefix}-a8908_14_55`]: "yes"
                }
              },
              {
                $or: [
                  {
                    [`${prefix}-a8908_14_57_m`]: "yes"
                  },
                  {
                    [`${prefix}-a8908_14_57_n`]: "yes"
                  }
                ]
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      id: `${prefix}-a8908_14_74_second_insured_month`,
      label: "Second insured: Month",
      max_length: 6,
      required: false,
      type: "free_text_field",
      eim: hasEim("a8908_14_74_second_insured_month", fragment_params),
      should_compile: is_joint_insured,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_74_second_insured_month` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_74_first_insured_month`,
      type: "free_text_field",
      eim: hasEim("a8908_14_74_first_insured_month", fragment_params),
      label: "First insured: Month",
      required: false,
      errors: {
        field_required: "Required"
      },
      max_length: 6,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                $not: {
                  [`${prefix}-a8908_14_55`]: "yes"
                }
              },
              {
                $or: [
                  {
                    [`${prefix}-a8908_14_57_m`]: "yes"
                  },
                  {
                    [`${prefix}-a8908_14_57_n`]: "yes"
                  }
                ]
              }
            ]
          }
        ]
      },
      should_compile: !is_joint_insured,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_74_first_insured_month` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_74_year`,
      type: "free_text_field",
      eim: hasEim("a8908_14_74_year", fragment_params),
      label: "Year",
      required: false,
      errors: {
        field_required: "Required"
      },
      max_length: 6,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                $not: {
                  [`${prefix}-a8908_14_55`]: "yes"
                }
              },
              {
                $or: [
                  {
                    [`${prefix}-a8908_14_57_m`]: "yes"
                  },
                  {
                    [`${prefix}-a8908_14_57_n`]: "yes"
                  }
                ]
              }
            ]
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_74_year` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_74_duration_of_discomfort`,
      type: "free_text_field",
      eim: hasEim("a8908_14_74_duration_of_discomfort", fragment_params),
      label: "Duration of discomfort",
      required: false,
      errors: {
        field_required: "Required"
      },
      max_length: 32,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                $not: {
                  [`${prefix}-a8908_14_55`]: "yes"
                }
              },
              {
                $or: [
                  {
                    [`${prefix}-a8908_14_57_m`]: "yes"
                  },
                  {
                    [`${prefix}-a8908_14_57_n`]: "yes"
                  }
                ]
              }
            ]
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_74_duration_of_discomfort` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                $not: {
                  [`${prefix}-a8908_14_55`]: "yes"
                }
              },
              {
                $or: [
                  {
                    [`${prefix}-a8908_14_57_m`]: "yes"
                  },
                  {
                    [`${prefix}-a8908_14_57_n`]: "yes"
                  }
                ]
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      id: `${prefix}-a8908_14_75_second_insured_month`,
      label: "Second insured: Month",
      max_length: 6,
      required: false,
      type: "free_text_field",
      eim: hasEim("a8908_14_75_second_insured_month", fragment_params),
      should_compile: is_joint_insured,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_75_second_insured_month` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_75_first_insured_month`,
      type: "free_text_field",
      eim: hasEim("a8908_14_75_first_insured_month", fragment_params),
      label: "First insured: Month",
      required: false,
      errors: {
        field_required: "Required"
      },
      max_length: 6,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                $not: {
                  [`${prefix}-a8908_14_55`]: "yes"
                }
              },
              {
                $or: [
                  {
                    [`${prefix}-a8908_14_57_m`]: "yes"
                  },
                  {
                    [`${prefix}-a8908_14_57_n`]: "yes"
                  }
                ]
              }
            ]
          }
        ]
      },
      should_compile: !is_joint_insured,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_75_first_insured_month` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_75_year`,
      type: "free_text_field",
      eim: hasEim("a8908_14_75_year", fragment_params),
      label: "Year",
      required: false,
      errors: {
        field_required: "Required"
      },
      max_length: 6,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                $not: {
                  [`${prefix}-a8908_14_55`]: "yes"
                }
              },
              {
                $or: [
                  {
                    [`${prefix}-a8908_14_57_m`]: "yes"
                  },
                  {
                    [`${prefix}-a8908_14_57_n`]: "yes"
                  }
                ]
              }
            ]
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_75_year` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                $not: {
                  [`${prefix}-a8908_14_55`]: "yes"
                }
              },
              {
                $or: [
                  {
                    [`${prefix}-a8908_14_57_m`]: "yes"
                  },
                  {
                    [`${prefix}-a8908_14_57_n`]: "yes"
                  }
                ]
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      id: `${prefix}-a8908_14_76_second_insured`,
      label: "Second insured",
      max_length: 95,
      required: false,
      type: "free_text_field",
      eim: hasEim("a8908_14_76_second_insured", fragment_params),
      should_compile: is_joint_insured,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_76_second_insured` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_76_first_insured`,
      type: "free_text_field",
      eim: hasEim("a8908_14_76_first_insured", fragment_params),
      label: "First insured",
      required: false,
      errors: {
        field_required: "Required"
      },
      max_length: 95,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                $not: {
                  [`${prefix}-a8908_14_55`]: "yes"
                }
              },
              {
                $or: [
                  {
                    [`${prefix}-a8908_14_57_m`]: "yes"
                  },
                  {
                    [`${prefix}-a8908_14_57_n`]: "yes"
                  }
                ]
              }
            ]
          }
        ]
      },
      should_compile: !is_joint_insured,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_76_first_insured` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_77`,
      type: "radio_group",
      eim: hasEim("a8908_14_77", fragment_params),
      title: "What is the frequency of your back pain?",
      options: [
        {
          value: "once_a_year",
          label: "Once a year"
        },
        {
          value: "2_to_5",
          label: "2 to 5 times a year"
        },
        {
          value: "over_5_times",
          label: "Over 5 times a year"
        }
      ],
      required: required,
      errors: {
        field_required: "Required"
      },
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                $not: {
                  [`${prefix}-a8908_14_55`]: "yes"
                }
              },
              {
                $or: [
                  {
                    [`${prefix}-a8908_14_57_m`]: "yes"
                  },
                  {
                    [`${prefix}-a8908_14_57_n`]: "yes"
                  }
                ]
              }
            ]
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_77` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_78_options`,
      type: "checkbox_group",
      eim: hasEim("a8908_14_78_options", fragment_params),
      title: "What area(s) of the back was involved?",
      options: [
        {
          value: "neck_cervical",
          label: "Neck (cervical)"
        },
        {
          value: "middle_thoracic",
          label: "Middle (thoracic)"
        },
        {
          value: "low_lumbosacral",
          label: "Low (lumbosacral)"
        }
      ],
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                $not: {
                  [`${prefix}-a8908_14_55`]: "yes"
                }
              },
              {
                $or: [
                  {
                    [`${prefix}-a8908_14_57_m`]: "yes"
                  },
                  {
                    [`${prefix}-a8908_14_57_n`]: "yes"
                  }
                ]
              }
            ]
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_78_options` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_79`,
      type: "radio_group",
      eim: hasEim("a8908_14_79", fragment_params),
      title: "Does the pain radiate?",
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
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                $not: {
                  [`${prefix}-a8908_14_55`]: "yes"
                }
              },
              {
                $or: [
                  {
                    [`${prefix}-a8908_14_57_m`]: "yes"
                  },
                  {
                    [`${prefix}-a8908_14_57_n`]: "yes"
                  }
                ]
              }
            ]
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_79` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_79_details`,
      type: "free_text_field",
      eim: hasEim("a8908_14_79_details", fragment_params),
      label: "If yes, where does it radiate to?",
      required: required,
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                $and: [
                  {
                    $not: {
                      [`${prefix}-a8908_14_55`]: "yes"
                    }
                  },
                  {
                    $or: [
                      {
                        [`${prefix}-a8908_14_57_m`]: "yes"
                      },
                      {
                        [`${prefix}-a8908_14_57_n`]: "yes"
                      }
                    ]
                  }
                ]
              },
              {
                [`${prefix}-a8908_14_79`]: "yes"
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      max_length: 75,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_79_details` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_80`,
      type: "radio_group",
      eim: hasEim("a8908_14_80", fragment_params),
      title: "Do you currently have any restriction of back movement?",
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
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                $not: {
                  [`${prefix}-a8908_14_55`]: "yes"
                }
              },
              {
                $or: [
                  {
                    [`${prefix}-a8908_14_57_m`]: "yes"
                  },
                  {
                    [`${prefix}-a8908_14_57_n`]: "yes"
                  }
                ]
              }
            ]
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_80` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_81_a`,
      type: "radio_group",
      eim: hasEim("a8908_14_81_a", fragment_params),
      title: "a) Undergone any X-rays or other investigation of your back?",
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
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                $not: {
                  [`${prefix}-a8908_14_55`]: "yes"
                }
              },
              {
                $or: [
                  {
                    [`${prefix}-a8908_14_57_m`]: "yes"
                  },
                  {
                    [`${prefix}-a8908_14_57_n`]: "yes"
                  }
                ]
              }
            ]
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_81_a` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_81_b`,
      type: "radio_group",
      eim: hasEim("a8908_14_81_b", fragment_params),
      title: "b) Had or been advised to have surgery?",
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
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                $not: {
                  [`${prefix}-a8908_14_55`]: "yes"
                }
              },
              {
                $or: [
                  {
                    [`${prefix}-a8908_14_57_m`]: "yes"
                  },
                  {
                    [`${prefix}-a8908_14_57_n`]: "yes"
                  }
                ]
              }
            ]
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_81_b` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_81_c`,
      type: "radio_group",
      eim: hasEim("a8908_14_81_c", fragment_params),
      title: "c) Been hospitalized for any back complaints?",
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
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                $not: {
                  [`${prefix}-a8908_14_55`]: "yes"
                }
              },
              {
                $or: [
                  {
                    [`${prefix}-a8908_14_57_m`]: "yes"
                  },
                  {
                    [`${prefix}-a8908_14_57_n`]: "yes"
                  }
                ]
              }
            ]
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_81_c` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_81_d`,
      type: "radio_group",
      eim: hasEim("a8908_14_81_d", fragment_params),
      title: "d) Been disabled or unable to work because of your back discomfort?",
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
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                $not: {
                  [`${prefix}-a8908_14_55`]: "yes"
                }
              },
              {
                $or: [
                  {
                    [`${prefix}-a8908_14_57_m`]: "yes"
                  },
                  {
                    [`${prefix}-a8908_14_57_n`]: "yes"
                  }
                ]
              }
            ]
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_81_d` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_81_e`,
      type: "radio_group",
      eim: hasEim("a8908_14_81_e", fragment_params),
      title: "e) Had chiropractic, physiotherapy or other treatment(s) for your back?",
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
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                $not: {
                  [`${prefix}-a8908_14_55`]: "yes"
                }
              },
              {
                $or: [
                  {
                    [`${prefix}-a8908_14_57_m`]: "yes"
                  },
                  {
                    [`${prefix}-a8908_14_57_n`]: "yes"
                  }
                ]
              }
            ]
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_81_e` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                $and: [
                  {
                    $not: {
                      [`${prefix}-a8908_14_55`]: "yes"
                    }
                  },
                  {
                    $or: [
                      {
                        [`${prefix}-a8908_14_57_m`]: "yes"
                      },
                      {
                        [`${prefix}-a8908_14_57_n`]: "yes"
                      }
                    ]
                  }
                ]
              },
              {
                $or: [
                  {
                    [`${prefix}-a8908_14_81_a`]: "yes"
                  },
                  {
                    [`${prefix}-a8908_14_81_b`]: "yes"
                  },
                  {
                    [`${prefix}-a8908_14_81_c`]: "yes"
                  },
                  {
                    [`${prefix}-a8908_14_81_d`]: "yes"
                  },
                  {
                    [`${prefix}-a8908_14_81_e`]: "yes"
                  }
                ]
              }
            ]
          }
        ]
      },
      errors: {
        field_required: "Required"
      },
      id: `${prefix}-a8908_14_82_second_insured`,
      label: "Second insured",
      required: required,
      title: "If yes to any question above: full name of healthcare providers, chiropractors or therapists consulted, and dates",
      type: "free_text_field",
      eim: hasEim("a8908_14_82_second_insured", fragment_params),
      should_compile: is_joint_insured,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_82_second_insured` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_82_first_insured`,
      type: "free_text_field",
      eim: hasEim("a8908_14_82_first_insured", fragment_params),
      label: "First insured",
      required: required,
      errors: {
        field_required: "Required"
      },
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                $and: [
                  {
                    $not: {
                      [`${prefix}-a8908_14_55`]: "yes"
                    }
                  },
                  {
                    $or: [
                      {
                        [`${prefix}-a8908_14_57_m`]: "yes"
                      },
                      {
                        [`${prefix}-a8908_14_57_n`]: "yes"
                      }
                    ]
                  }
                ]
              },
              {
                $or: [
                  {
                    [`${prefix}-a8908_14_81_a`]: "yes"
                  },
                  {
                    [`${prefix}-a8908_14_81_b`]: "yes"
                  },
                  {
                    [`${prefix}-a8908_14_81_c`]: "yes"
                  },
                  {
                    [`${prefix}-a8908_14_81_d`]: "yes"
                  },
                  {
                    [`${prefix}-a8908_14_81_e`]: "yes"
                  }
                ]
              }
            ]
          }
        ]
      },
      title: "If yes to any question above: full name of healthcare providers, chiropractors or therapists consulted, and dates",
      should_compile: !is_joint_insured,
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_82_first_insured` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_83`,
      type: "radio_group",
      eim: hasEim("a8908_14_83", fragment_params),
      title: "For physical or psychological reasons, do you currently need or use the help or supervision of another person to perform any of the following activities: driving, arranging transportation, using the telephone, managing finances, doing housework or laundry, shopping or meal preparation?",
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
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-age_ifl`]: {
              $gte: 70
            }
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_83` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_84_a`,
      type: "radio_group",
      eim: hasEim("a8908_14_84_a", fragment_params),
      title: "a) Unable to perform activities of daily living on your own, such as bathing, dressing, toileting, eating, transferring from bed to chair, or controlling bladder or bowel function?",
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
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-age_ifl`]: {
              $gte: 70
            }
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_84_a` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_84_b`,
      type: "radio_group",
      eim: hasEim("a8908_14_84_b", fragment_params),
      title: "b) In receipt of home care or adult care, or confined to a home for the aged, nursing home or other institution, or recommended to receive any such care?",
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
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-age_ifl`]: {
              $gte: 70
            }
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_84_b` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_84_c`,
      type: "radio_group",
      eim: hasEim("a8908_14_84_c", fragment_params),
      title: "c) A user of any medical equipment such as a respirator, oxygen device, walker, wheelchair, cane or any other type of mobility assistance?",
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
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-age_ifl`]: {
              $gte: 70
            }
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_84_c` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_14_85`,
      type: "radio_group",
      eim: hasEim("a8908_14_85", fragment_params),
      title: "Have you fallen or been injured in the past 3 years?",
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
            "context.application_form": "17-8908"
          },
          {
            [`${prefix}-age_ifl`]: {
              $gte: 70
            }
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_14_85` }] : undefined,
      editable: is_client ? true : undefined
    },
    {
      id: `${prefix}-a8908_details_14_86`,
      type: "multi_sub_form",
      title: "Details for yes answers above",
      max: 4,
      button_text: "Add a row",
      remove_text: "Remove",
      fields: [
        {
          id: "question_number",
          type: "free_text_field",
          eim: hasEim("a8908_details_14_86_question_number", fragment_params),
          label: "Question number",
          required: required,
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "conditions_symptoms_duration",
          type: "free_text_field",
          eim: hasEim("a8908_details_14_86_conditions_symptoms_duration", fragment_params),
          label: "Conditions/symptoms, duration, tests, results and treatment",
          required: required,
          errors: {
            field_required: "Required"
          }
        },
        {
          id: "date_month_year",
          type: "free_text_field",
          eim: hasEim("a8908_details_14_86_date_month_year", fragment_params),
          label: "Date (month/year)",
          mask: "##/####",
          required: required,
          errors: {
            invalid_value: "Enter a valid value",
            field_required: "Required"
          }
        },
        {
          id: "name_and_address",
          type: "free_text_field",
          eim: hasEim("a8908_details_14_86_name_and_address", fragment_params),
          label: "Name and address of healthcare provider, clinic and/or hospital",
          required: required,
          errors: {
            field_required: "Required"
          }
        }
      ],
      required: required,
      errors: {
        field_required: "Required",
        generic_error: "Check the rows above"
      },
      display_if: {
        $and: [
          {
            "context.application_form": "17-8908"
          },
          {
            $and: [
              {
                [`${prefix}-age_ifl`]: {
                  $gte: 70
                }
              },
              {
                $or: [
                  {
                    [`${prefix}-a8908_14_83`]: "yes"
                  },
                  {
                    [`${prefix}-a8908_14_84_a`]: "yes"
                  },
                  {
                    [`${prefix}-a8908_14_84_b`]: "yes"
                  },
                  {
                    [`${prefix}-a8908_14_84_c`]: "yes"
                  },
                  {
                    [`${prefix}-a8908_14_85`]: "yes"
                  }
                ]
              }
            ]
          }
        ]
      },
      binding: is_client ? [{ condition: { "context.advisor_or_client_driven": "advisor_first" }, copy_value: `context.draft-${prefix}-a8908_details_14_86` }] : undefined,
      editable: is_client ? true : undefined
    }
  ].filter(({ should_compile }) => should_compile || should_compile === undefined);

  removeShouldCompile(fields);
  return applyDisplayIf(fields, display_if);
};
