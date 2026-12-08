// ╻━━━━━━━━━━━━━╻━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━╻
// ┃   /\___/\   ┃ This fluffy file is part of Project-Archive.                     ┃
// ┃  (  ^w^  )  ┃ Licensed under the GNU AGPL v3.                                  ┃
// ┃  /|  ♥  |\  ┃ We appreciate a little credit for our cute fluffy files!         ┃
// ┃ (_|     |_) ┃ SPDX-License-Identifier: AGPL-3.0-only                           ┃
// ┃    U---U    ┃ Please don't leave too much fur, this file is already too fluffy.┃
// ╹━━━━━━━━━━━━━╹━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━╹

import express from 'express'
import env from 'dotenv'
import { DataBaseAPIHandlerPrivate } from './Api/DataBaseAPIHandlerPrivate.js';
env.config()

const DatabaseAPIPort = Number(process.env['DATABASEAPIPORT'])
const request_auth_key = process.env['DATABASEREQUESTAUTHKEY']

DataBaseAPIHandlerPrivate(express, DatabaseAPIPort, request_auth_key)