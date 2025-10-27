const { differenceInHours } = require('date-fns');
const matchModel = require("../models/match/matchModel.js");
const matchStatusDates = require("../models/match/matchStatusDate.js");
const transactionModel = require("../models/match/transactionModel.js");
const applicantModel = require("../models/requirement/applicantRequirementModel.js");
const requirementModel = require("../models/requirement/requirementModel.js");

const sendPay = async () => {
    try {
        const caducatesMatchs = await matchModel.findAll({
            where: {
                unDone: false
            }
        });
        for (const match of caducatesMatchs) {
            await handleSingleMatch(match);
        }
    } catch (error) {
        console.error('Error al obtener los matchs:', error);
    }
};

const handleSingleMatch = async (match) => {
    const createdAt = new Date(match.createdAt);
    const now = new Date();

    const hoursPassed = differenceInHours(now, createdAt);
    if (hoursPassed > 2) {
        await matchStatusDates.destroy({ where: { matchId: match.id } });
        await transactionModel.destroy({ where: { matchId: match.id } });
        const checkRequirement = await requirementModel.findByPk(match.requirementId);
        await checkRequirement.update({ requirementStatusId: 2 });
        await applicantModel.update(
            { applicantStatusId: 1 },
            { where: { requirementId: match.requirementId } }
        );
        await match.update({ unDone: true });
        await match.destroy();
    }
};

module.exports = sendPay;
