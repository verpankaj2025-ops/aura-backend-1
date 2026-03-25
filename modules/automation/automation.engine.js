import Automation from "./automation.model.js"

export const runAutomation = async ({ message, lead }) => {
  try {
    const automations = await Automation.find({ isActive: true })

    for (const rule of automations) {
      // 🔥 TRIGGER CHECK
      if (rule.trigger === "MESSAGE_RECEIVED") {

        let conditionPassed = true

        // 🔥 CONDITIONS CHECK
        for (const cond of rule.conditions) {

          if (cond.type === "KEYWORD") {
            if (!message.toLowerCase().includes(cond.value.toLowerCase())) {
              conditionPassed = false
            }
          }

          if (cond.type === "VISIT_COUNT") {
            if (lead.visitCount < Number(cond.value)) {
              conditionPassed = false
            }
          }

        }

        // 🔥 ACTION EXECUTION
        if (conditionPassed) {
          for (const action of rule.actions) {

            if (action.type === "SEND_MESSAGE") {
              return {
                handled: true,
                reply: action.value,
              }
            }

          }
        }

      }
    }

    return { handled: false }

  } catch (err) {
    console.error("AUTOMATION ERROR:", err)
    return { handled: false }
  }
}
