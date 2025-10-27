// profile Models
const ProfileModel = require('./profile/profileModel.js');
const ProfileRoleModel = require('./profile/profileRoleModel.js');
const ProfileStatusModel = require('./profile/profileStatusModel.js');

const artistModel = require('./users/artistModel.js');
const adminModel = require('./users/adminModel.js');
const clientModel = require('./users/clientModel.js');

// role model
const RoleModel = require('./role/RoleModel.js');

// question
const QuestionModel = require('./question/questionModel.js');
const AnswerModel = require('./question/answerModel.js');

// artist
const Speciality = require('./artist/specialityModel');
const ArtistSpeciality = require('./artist/artistSpecialityModel');
const RegionCoverage = require('./artist/regionCoverageModel');
const artistCoverageRegion = require('./artist/artistCoverageRegion');
const Style = require('./artist/styleModel');
const ArtistStyle = require('./artist/artistStyleModel');

// Match
const Commision = require('./match/commisionModel.js');
const ArtistCommision = require('./match/artistCommisionModel.js');
// const Evidence = require('./match/evidenceModel.js');
const Match = require('./match/matchModel.js');
const MatchStatusDate = require('./match/matchStatusDate.js');
const MatchStatus = require('./match/matchStatusModel.js');
const TransactionStatus = require('./match/transactionStatusModel.js');
const Transaction = require('./match/transactionModel.js');
const MatchConversation = require('./match/matchConversationModel');
const UndoRequest = require('./match/undoRequestModel.js');

// requirement
const ArtTypeCharacteristic = require('./requirement/artTypeCharacteristicMode.js');
const Requirement = require('./requirement/requirementModel.js');
const RequirementCharacteristic = require('./requirement/requirementCharacteristicModel.js');
const RequirementCharacteristicResponse = require('./requirement/requirementCharacteristicResponseModel.js');
const ArtType = require('./requirement/artTypeModel.js');
const Characteristic = require('./requirement/characteristicModel.js');
const Option = require('./requirement/optionModel.js');
const MandatoryCharacteristic = require('./requirement/mandatoryCharacteristicModel.js');
const RequirementStatus = require('./requirement/requirementStatusModel.js');
const Service = require('./requirement/serviceModel.js');
const CommuneModel = require('./requirement/communeModel');
const ApplicantRequirementModel = require('./requirement/applicantRequirementModel.js');
const ApplicantStatusModel = require('./requirement/applicantStatusModel.js');
const ReportModel = require('./requirement/reportModel');
const reportStateModel = require('./requirement/reportStatusModel');
const feedBackModel = require('./profile/feedbackModel');

// file
const File = require('./resource/fileModel');

function setupModels(sequelize) {
  // --- Initialize ---
  ProfileModel.initialize(sequelize);
  RoleModel.initialize(sequelize);
  ProfileRoleModel.initialize(sequelize);
  ProfileStatusModel.initialize(sequelize);
  QuestionModel.initialize(sequelize);
  AnswerModel.initialize(sequelize);
  artistModel.initialize(sequelize);
  adminModel.initialize(sequelize);
  clientModel.initialize(sequelize);
  feedBackModel.initialize(sequelize);

  // // artist
  Speciality.initialize(sequelize);
  RegionCoverage.initialize(sequelize);
  ArtistSpeciality.initialize(sequelize);
  artistCoverageRegion.initialize(sequelize);
  File.initialize(sequelize);
  Style.initialize(sequelize);
  ArtistStyle.initialize(sequelize);

  // // match
  Commision.initialize(sequelize);
  ArtistCommision.initialize(sequelize);
  // Evidence.initialize(sequelize);
  Match.initialize(sequelize);
  MatchStatusDate.initialize(sequelize);
  MatchStatus.initialize(sequelize);
  Transaction.initialize(sequelize);
  UndoRequest.initialize(sequelize);
  TransactionStatus.initialize(sequelize);
  MatchConversation.initialize(sequelize);

  // requirement
  ArtTypeCharacteristic.initialize(sequelize);
  Requirement.initialize(sequelize);
  RequirementCharacteristic.initialize(sequelize);
  RequirementCharacteristicResponse.initialize(sequelize);
  ArtType.initialize(sequelize);
  Characteristic.initialize(sequelize);
  MandatoryCharacteristic.initialize(sequelize);
  Option.initialize(sequelize);
  RequirementStatus.initialize(sequelize);
  Service.initialize(sequelize);
  CommuneModel.initialize(sequelize);
  ApplicantRequirementModel.initialize(sequelize);
  ApplicantStatusModel.initialize(sequelize);
  ReportModel.initialize(sequelize);
  reportStateModel.initialize(sequelize);

  // --- associations ---
  // profile association
  ProfileModel.associate(sequelize.models);
  ProfileStatusModel.associate(sequelize.models);
  // // role association
  RoleModel.associate(sequelize.models);
  ProfileRoleModel.associate(sequelize.models);
  // // question association
  QuestionModel.associate(sequelize.models);
  AnswerModel.associate(sequelize.models);

  // // artist association
  Speciality.associate(sequelize.models);
  RegionCoverage.associate(sequelize.models);
  ArtistSpeciality.associate(sequelize.models);
  artistCoverageRegion.associate(sequelize.models);
  File.associate(sequelize.models);
  Style.associate(sequelize.models);
  ArtistStyle.associate(sequelize.models);
  artistModel.associate(sequelize.models);
  adminModel.associate(sequelize.models);
  clientModel.associate(sequelize.models);

  // // match association
  Commision.associate(sequelize.models);
  ArtistCommision.associate(sequelize.models);
  // Evidence.associate(sequelize.models);
  Match.associate(sequelize.models);
  MatchStatusDate.associate(sequelize.models);
  MatchStatus.associate(sequelize.models);
  Transaction.associate(sequelize.models);
  UndoRequest.associate(sequelize.models);
  TransactionStatus.associate(sequelize.models);
  MatchConversation.associate(sequelize.models);

  // // requirement association
  ArtTypeCharacteristic.associate(sequelize.models);
  Requirement.associate(sequelize.models);
  RequirementCharacteristic.associate(sequelize.models);
  RequirementCharacteristicResponse.associate(sequelize.models);
  ArtType.associate(sequelize.models);
  Characteristic.associate(sequelize.models);
  MandatoryCharacteristic.associate(sequelize.models);
  Option.associate(sequelize.models);
  RequirementStatus.associate(sequelize.models);
  Service.associate(sequelize.models);
  CommuneModel.associate(sequelize.models);
  ApplicantRequirementModel.associate(sequelize.models);
  ApplicantStatusModel.associate(sequelize.models);
  ReportModel.associate(sequelize.models);
  reportStateModel.associate(sequelize.models);
  feedBackModel.associate(sequelize.models);
}

module.exports = setupModels;
