import express from 'express'
import { SiteHost } from './Private/out/SiteHoster.js'

const sitePort = 8080


SiteHost(express, sitePort)