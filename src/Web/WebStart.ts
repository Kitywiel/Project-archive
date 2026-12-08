// ╻━━━━━━━━━━━━━╻━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━╻
// ┃   /\___/\   ┃ This fluffy file is part of Project-Archive.                     ┃
// ┃  (  ^w^  )  ┃ Licensed under the GNU AGPL v3.                                  ┃
// ┃  /|  ♥  |\  ┃ We appreciate a little credit for our cute fluffy files!         ┃
// ┃ (_|     |_) ┃ SPDX-License-Identifier: AGPL-3.0-only                           ┃
// ┃    U---U    ┃ Please don't leave too much fur, this file is already too fluffy.┃
// ╹━━━━━━━━━━━━━╹━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━╹

import express from 'express'
import { SiteHost } from './Private/out/SiteHoster.js'

const sitePort = 8080


SiteHost(express, sitePort)