#!/usr/bin/env groovy
@Library('cplib@feature/quay-migration') _
import com.guidewell.paas.cplib.helpers.Build
import com.guidewell.paas.cplib.helpers.Workspace
import com.guidewell.paas.cplib.utils.Openshift

def bld = new Build()
def wspace = new Workspace()
def osh = new Openshift()

/*
- - - - - - - - - - - - - - - - - - - - - - - - - - - -
Please enter the Pipeline input values:
* OpenShift Project Name without the environment name suffix
* Application Name to be built and deployed
* Gradle tasks and options that need to executed
* The application release tag
* Baseline code boolean value
- - - - - - - - - - - - - - - - - - - - - - - - - - - -
*/
def project = "ext-provider-sites"
def appName = "medicare-pricing"
def appReleaseTag = ""
def baselineCode = false

/*
- - - - - - - - - - - - - - - - - - - - - - - - - - - -
Jenkins pipeline
- - - - - - - - - - - - - - - - - - - - - - - - - - - -
*/
pipeline {

    /*
    - - - - - - - - - - - - - - - - - - - - - - - - - - - -
    Global configurations for pipeline
    - - - - - - - - - - - - - - - - - - - - - - - - - - - -
    */
    agent { label "nodejs || gcc" }
    tools { nodejs "nodejs-22.11.0" }
   
    options {
      disableConcurrentBuilds()
      buildDiscarder(logRotator(numToKeepStr: '30', daysToKeepStr: '100'))
      gitLabConnection('GitLab')
      gitlabCommitStatus(name: 'jenkins')
      timestamps()
      skipStagesAfterUnstable()
    }
    triggers {
      gitlab(
        triggerOnPush: true,
        triggerOnMergeRequest: true,
        branchFilterType: 'RegexBasedFilter',
        targetBranchRegex: '(.*master.*,.*dev.*,.*stage.*)'
      )
	  }
	
    /*
    - - - - - - - - - - - - - - - - - - - - - - - - - - - -
    Parameter definitions for pipeline
    - - - - - - - - - - - - - - - - - - - - - - - - - - - -
    */
    parameters {
        choice(
          choices: ['unit','test','prod'], 
          description: 'What pipeline to deploy to?', 
          name: 'PIPELINE'
        )
        string(
          defaultValue: 'Pranitha.Dubbaka@guidewellsource.com', 
          description: 'Comma-delimited list of recipients to receive build Notifications', 
          name: 'NOTIFICATION_EMAIL'
        )       
        string (
          name : 'APP_RELEASE_TAG',
          defaultValue: '',
          description: '[Optional] Application Docker release tag (e.g. master, 1.0.0, 1.0.0.15). Please use this if you need to deploy an earlier version of the code that is already built (No build will be done in this case).'
        )
         booleanParam(
          defaultValue:false, 
          description:'This must be checked for release management to approve deployment to PROD', 
          name:'PROD_APPROVAL_REQUIRED'
        )
        string(
          defaultValue: 'David.Smith@guidewellsource.com', 
          description: 'Comma-delimited list of approvers who approve the production build', 
          name: 'PROD_APPROVER_EMAIL'
        )
        string (
          name : 'CHANGE_TICKET',
          defaultValue: '',
          description: '[N/A for Non Production Deploy] Change ticket for production deployment (e.g. C170100035).'
        )
        string (
          name : 'TASK_ID',
          defaultValue: '',
          description: 'Task ID for change ticket for production deployment (e.g. TAS993621).'
        )
    }

    stages {

        /*
        - - - - - - - - - - - - - - - - - - - - - - - - - - - -
        Application Prep - Stage Prepare
        Checkout code and initializing the pipeline libs.
        Please make sure that the operations team has prepped the config repository
        to manage application environment specific sensitive properties.
        - - - - - - - - - - - - - - - - - - - - - - - - - - - -
        */
        stage('Prepare') {
        	steps {
              script {
                cleanWs()
                deleteDir()
            	  log.info "Explicit scm checkout ..."
        			  checkout scm
        		    log.info "Init workspace ..."	  
                wspace.init()  
                appReleaseTag = params.APP_RELEASE_TAG       
                currentBuild.description = "${appName} - ${params.PIPELINE} - ${appReleaseTag} ${params.CHANGE_TICKET}"           
            	}
            }
        }//Close stage 'Prepare'
		
        /*
        - - - - - - - - - - - - - - - - - - - - - - - - - - - -
        Application Build - Stage Build Artifacts
        Build out of your application, please customize this as need be.
        - - - - - - - - - - - - - - - - - - - - - - - - - - - -
        */
        stage('Build MEDPARD Artifacts') {
          steps {           
            script {              
              if(stringutil.isEmpty(appReleaseTag)){
                log.info "Building MEDPARD Artifacts"               
                appName = "medpard-ui"  
                tmp_dir = "tmp"
                deployments_dir = tmp_dir  
                sh """
                  npm cache clear --force
                  npm cache verify
                  npm install --force
                  npm run build:${PIPELINE}
                  echo "Preparing Image contents ..."
                  echo "Copy necessary build artifacts into the deployments dir ..."                
                  rm -rf ${deployments_dir}
                  mkdir -p ${deployments_dir}
                  cp -pr build server.js package.json ${deployments_dir}
                  chmod -R 777 ${deployments_dir}
                  mv package.json _package.json
                  rm -rf node_modules
                  mv package-install-libs.json package.json
                  npm install --save express@4.21.2 path cors body-parser@2.2.1 express-csp-header@6.1.0
                  cp -pr node_modules ${deployments_dir} 
                """
              }
              log.info "Displaying contents of project root folder"
              sh """ls -lt"""      
            }
          } 
        } 
		
      
        /*
        - - - - - - - - - - - - - - - - - - - - - - - - - - - -
        Application Build - Docker Image Build - Stage Build Image
        Builds the Docker image for your application.
        - - - - - - - - - - - - - - - - - - - - - - - - - - - -
		*/
        stage('Build Image') {
           when {
            expression { appReleaseTag == '' }
          }

          steps {           
              script {
                if(!wspace.releaseVersionExists()) {
                  wspace.initProperties()
                  appReleaseTag = wspace.getBuildProperty("version") + "." + env.BUILD_NUMBER +"_"+ new Date().format("yyyyMMdd-HHmmss")
                  osh.oseLoginDev(constantsutil.GWS_OSE4X_APPS) //there would be another cluster variable for GWS                     
                  appReleaseTag = osh.buildAppImage(appName, appReleaseTag)
                  osh.oseLogout()
                  currentBuild.description = "${appName} - ${params.PIPELINE} - ${appReleaseTag} ${params.CHANGE_TICKET}"
                }
            }
          }
	      }
		
        stage('Fingerprint Artifact') {
          steps {
            script {
                imgProject = "exts-image"
                log.info "Preparing Image hash ..."
                echo "App name = ${appName}, AppTag = ${appReleaseTag}"  
                //login
                osh.oseLoginDev(constantsutil.GWS_OSE4X_APPS) //there would be another cluster variable for GWS   
                // Openshift 4x image 
                imagehash = sh(returnStdout: true, script: "oc describe istag '${appName}':'${appReleaseTag}' -n '${imgProject}' | grep 'Image Name' | cut -d : -f3")
                echo "Image name = ${appName}"             
                log.info "Image hash ...${imagehash}" 
                //logout
                osh.oseLogout()   
            }
          }
        }

        stage('Deploy Unit') {
            when {
              expression { params.PIPELINE == 'unit' }
            }
            steps {
              script {
                  env = "unit"
                  projectName = project + "-" + env
                  osh.oseLoginDev(constantsutil.GWS_OSE4X_APPS) 
                  osh.deploy(projectName, appName, env, appReleaseTag)
                  osh.oseLogout()
              }
            }
        }//Close stage 'Deploy Unit'

        /*
        - - - - - - - - - - - - - - - - - - - - - - - - - - - -
        Application Deploy - Stage Deploy Test
        Deploys the respective docker image into the container space.
        - - - - - - - - - - - - - - - - - - - - - - - - - - - -*/
       
        stage('Deploy Test') {
           when {
              expression { params.PIPELINE == 'test' }
            }
            steps {
                script {
                    env = "test"
                    projectName = project + "-" + env
                    osh.oseLoginDev(constantsutil.GWS_OSE4X_APPS) 
                    osh.deploy(projectName, appName, env, appReleaseTag)
					          osh.oseLogout()
                }
            }
        }//Close stage 'Deploy Test'

        /*
         - - - - - - - - - - - - - - - - - - - - - - - - - - - -
        Application Deploy - Prod Deploy Test
        Deploys the respective docker image into the container space.
        - - - - - - - - - - - - - - - - - - - - - - - - - - - -*/
       
        stage('Deploy Prod') {
            when {
              expression { params.PIPELINE == 'prod' }
              expression { params.PROD_APPROVAL_REQUIRED }
            }
            steps {
               //script {
                  //emailMessage = "Please approve the ${JOB_NAME}, APP ${appName} build number ${BUILD_NUMBER} to deploy to PROD environment. The Jenkinks Job URL - ${JOB_URL}"
                  // pipe.sendEmail("Approval required for ${appName}/${BUILD_NUMBER} deploy to PROD", emailMessage, "${params.PROD_APPROVER_EMAIL}")
                //}
                echo "Approval for Prod..."
                echo "Approval for branch ${env.BRANCH_NAME}"
                // checkRemedyStatus prod: "${params.PIPELINE == 'prod'}",notification: "${params.PROD_APPROVER_EMAIL}", ticket: "${params.TASK_ID}"
                script {
                    env = "prod"
                    projectName = project + "-" + env
                    imgProject ="exts-image"
                    osh.oseLoginProd(constantsutil.GWS_OSE4X_APPS) 
                    //sh "oc delete route medpard-ui-external -n=ext-provider-sites-prod"
                    //sh "oc scale deployment medpard-ui --replicas=0 -n ext-provider-sites-prod"
                    osh.deploy(projectName, appName, env, appReleaseTag)                   
					          osh.oseLogout()
                    // Git tagging
                    echo "----------TAGGING THE RELEASE ${appReleaseTag} IN GIT-------------"
                    sh """
                      git tag ${appReleaseTag} -m "${appName} Change Ticket Number: ${params.CHANGE_TICKET}"
                      git push origin --tags 
                    """
                }
            }
        }//Close stage 'Deploy Prod'
        
    }//Close stages
    post {
      success {
        mail to: params.NOTIFICATION_EMAIL,
        subject: "Jenkins job from in ${params.PIPELINE} for Project MEDPARD finished successfully: ${currentBuild.fullDisplayName}",
        body: 'Success!'
      }
      failure {
        mail to: params.NOTIFICATION_EMAIL,
        subject: "Jenkins job from in ${params.PIPELINE} for Project MEDPARD failed: ${currentBuild.fullDisplayName}",
        body: "Something is wrong with ${env.BUILD_URL}"
      }
    }
}//Close pipeline
