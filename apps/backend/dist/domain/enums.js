"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SyncStatus = exports.UserStatus = exports.UserRole = void 0;
var UserRole;
(function (UserRole) {
    UserRole["STUDENT"] = "STUDENT";
    UserRole["TEACHER"] = "TEACHER";
    UserRole["ADMIN"] = "ADMIN";
})(UserRole || (exports.UserRole = UserRole = {}));
var UserStatus;
(function (UserStatus) {
    UserStatus["ACTIVE"] = "ACTIVE";
    UserStatus["INACTIVE"] = "INACTIVE";
})(UserStatus || (exports.UserStatus = UserStatus = {}));
var SyncStatus;
(function (SyncStatus) {
    SyncStatus["PENDING"] = "PENDING";
    SyncStatus["SYNCED"] = "SYNCED";
    SyncStatus["CONFLICT"] = "CONFLICT";
})(SyncStatus || (exports.SyncStatus = SyncStatus = {}));
//# sourceMappingURL=enums.js.map