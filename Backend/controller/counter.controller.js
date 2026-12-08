const Counter = require("../models/counter.model");

exports.generateCode = async () => {
  const result = await Counter.findByIdAndUpdate(
    { _id: "member_code" },
    { $inc: { sequcene_value: 1 } },
    { new: true, upsert: true },
  );
  const memberCode = String(result.sequcene_value).padStart(6, '0');
  return memberCode;
};


