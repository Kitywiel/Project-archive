// ╻━━━━━━━━━━━━━╻━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━╻
// ┃   /\___/\   ┃ This fluffy file is part of Project-Archive.                     ┃
// ┃  (  ^w^  )  ┃ Licensed under the GNU AGPL v3.                                  ┃
// ┃  /|  ♥  |\  ┃ We appreciate a little credit for our cute fluffy files!         ┃
// ┃ (_|     |_) ┃ SPDX-License-Identifier: AGPL-3.0-only                           ┃
// ┃    U---U    ┃ Please don't leave too much fur, this file is already too fluffy.┃
// ╹━━━━━━━━━━━━━╹━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━╹

// source imports
import { type Request, type Response } from 'express'
import { UserDataRead } from './DatabaseSearch.js';

// files main function
export function DataBaseAPIHandlerPrivate(express: any, port: number, request_auth_key: string | undefined): Error | void {
  if (!request_auth_key) return new Error('No Api Auth Key Set')
  const app = express()
  app.set('port', port)

  // data request api
  app.get('/owo', (req: Request, res: Response) => {

    // checks if the sender / requester is auth if not it fails
    if (req.headers['auth_key'] === request_auth_key) {

      // handles the requetsed data type
      const request_type = req.headers['request_type']

      // checks the requested data type
      switch(request_type) {
        case 'user':
          
          // data request types
          const username_search = req.headers['username_search']
          const username_request_type = req.headers['username_request_type']

          // just dus nothing fr fr
          if (!username_request_type) {}
          else if (!username_search) {}
          else {

            // if anything is set this will run
            switch(username_request_type) {
              case 'full': 

                // this will give the following
                // [ playtime, kills, deaths, total message, first join, last leave, total joins, total leaves ]
                UserDataRead(username_search.toString(), 'full')
                break;
              
              default:

                break;
            }
          }


          break;

        case 'message':

          break

        case 'death':

          break;

        case 'kill': 

          break;

        // if none of the valid types are requested this will trigger
        default: 

          // gives no header profided error
          if (!request_type) {
            res.send({
              status: 'No Request_type provided',
              fix: 'please send any of the folowing valid request types with request_type',
              types: 'user, message, death, kill'
            })
          } else { // gives no falid value error
            res.send({
              status: 'Request header was invalid',
              fix: 'please use any of the following valid request types: [user, message, death, kill]'
            })
          }
          break;
        } 
      }else { // sends request blocked
        res.send({
          status: 'your request has been blocked'
        })
    }
  });

  //   switch (req.headers['request_type']) {
      
  //     // user request handler
  //     case 'user':
  //       // sets the 3 request api's
  //       const requestUserame = req.headers['username_search']
  //       const usernameRequestType = req.headers['username_request_type']

  //       switch(usernameRequestType){
  //         case 'all-data':
           
  //           break;

  //         default:

  //           break;
  //       }

  //       break;
    
  //     default:
  //       break;
  //   }
  // })

  app.listen(app.get('Port'))
}