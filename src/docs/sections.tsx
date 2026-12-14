import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { Architecture } from './Architecture'
import { C, Code, Note, Steps, Table } from './parts'

export type Section = { id: string; title: string; body: ReactNode }

export const groups: { label: string; sections: Section[] }[] = [
  {
    label: 'Using it',
    sections: [
      {
        id: 'get-started',
        title: 'Get started',
        body: (
          <>
            <p>You need Windows, Python 3.9 to 3.12, Git, and a built-in or USB webcam. You can use a recorded video instead of a camera. A graphics card is optional.</p>
            <h3>1. Download the project</h3>
            <Code>{`git clone https://github.com/dejidev/Exam-Hall-Detection-System.git
cd Exam-Hall-Detection-System`}</Code>
            <h3>2. Install it</h3>
            <Code>{`python -m venv venv
venv\\Scripts\\activate
pip install -r requirements.txt`}</Code>
            <p>This includes PyTorch, so it downloads a few hundred megabytes. The YOLO12 model comes with the project.</p>
            <h3>3. Start it</h3>
            <Code>python app.py</Code>
            <p>
              Wait for "System ready" in the console, then open <C>http://localhost:8800/dashboard</C>. If port 8800 is unavailable, it uses 8801 instead and shows the address in the console.
            </p>
          </>
        ),
      },
      {
        id: 'run-an-exam',
        title: 'Run an exam',
        body: (
          <>
            <p>Cameras and alerts work as soon as the system starts, but evidence is only saved during an exam session.</p>
            <Steps>
              <li>
                On the dashboard, select <b>Start Exam</b> and enter a name, such as "CS301 Midterm".
              </li>
              <li>
                If some items are allowed, open <b>Detection Rules</b> and untick them. The change applies from the next check.
              </li>
              <li>Watch the camera grid. Select a camera to see it larger.</li>
              <li>
                Select <b>Stop Exam</b> when it ends.
              </li>
              <li>
                Open the <b>Evidence Gallery</b> to review images and clips. You can filter them by session, camera or rule.
              </li>
            </Steps>
            <p>One session covers every camera, and only one can run at a time. Detection Rules go back to flagging everything when you restart the system.</p>
            <Note>An alert is a reason to look, not proof of cheating. A person should review the evidence before anything is decided.</Note>
          </>
        ),
      },
      {
        id: 'use-a-recording',
        title: 'Use a recording',
        body: (
          <>
            <p>
              Select <b>Upload Video</b> on the dashboard. The recording goes through the same detection as a live camera, at its normal speed. You can pause, restart, loop or jump to any point.
            </p>
            <p>Detection stops while a recording is paused. Removing it also deletes the uploaded copy, but any evidence already saved stays.</p>
          </>
        ),
      },
      {
        id: 'evidence-files',
        title: 'Evidence files',
        body: (
          <>
            <p>Each exam gets its own folder. The system never deletes these, so remove old ones yourself.</p>
            <Code>{`exam_detections/
  cs301_midterm_20260910_090000/
    meta.json          exam name, start and end time
    log.csv            one row per alert
    anomaly_images/    full frames with the student outlined
    anomaly_videos/    short WebM clips`}</Code>
            <p>
              Each row in <C>log.csv</C> records the time, camera, student number, rules broken, how long they lasted, and the image and clip names. Clips run from about 3.5 seconds before the alert to 2 seconds after, so they appear slightly later than the image.
            </p>
          </>
        ),
      },
    ],
  },
  {
    label: 'Adjusting it',
    sections: [
      {
        id: 'what-gets-flagged',
        title: 'What gets flagged',
        body: (
          <>
            <Table
              head={['Rule', 'What triggers it', 'When it alerts']}
              rows={[
                [<b key="r">Prohibited item</b>, 'Phone, book, laptop, keyboard, mouse or remote', 'On sight'],
                [<b key="r">Looking left or right</b>, 'Head turned more than 22°', 'After two checks in a row'],
                [<b key="r">Eyes left or right</b>, "Iris more than 15% of the eye's width from centre", 'After two checks in a row'],
                [<b key="r">Talking</b>, 'Lips apart by more than 16% of mouth width', 'After two checks in a row'],
              ]}
            />
            <p>
              Checks are two seconds apart. After an alert, the same rule stays quiet for that student for 10 seconds. You can try this in the <Link to="/demo">demo</Link>.
            </p>
            <p>A hidden face is not flagged, because students look down to write. Of the prohibited items, only phones were included in testing. The list also contains "tablet", but the supplied model can't recognise one.</p>
            <h3>Deciding who has an item</h3>
            <Steps>
              <li>The person with the closest wrist, within 100 pixels.</li>
              <li>Otherwise, a person whose box contains the item.</li>
              <li>Otherwise, the nearest person within 150 pixels.</li>
            </Steps>
            <p>If nobody matches, there is no alert.</p>
          </>
        ),
      },
      {
        id: 'settings',
        title: 'Settings',
        body: (
          <>
            <h3>Server settings</h3>
            <p>Set these as environment variables before you start the system.</p>
            <Table
              head={['Variable', 'Default', 'What it changes']}
              rows={[
                [<C key="c">EXAM_WORKER_COUNT</C>, '2', 'Number of detection processes'],
                [<C key="c">EXAM_PROCESS_INTERVAL</C>, '2.0', 'Seconds between checks on each camera'],
                [<C key="c">EXAM_STREAM_FPS</C>, '10', 'Live video frames per second'],
                [<C key="c">EXAM_STREAM_JPEG_QUALITY</C>, '90', 'Live video image quality'],
                [<C key="c">EXAM_STREAM_MIRROR</C>, 'true', 'Mirrors the live video only, not alerts or evidence'],
              ]}
            />
            <p>For example, in PowerShell:</p>
            <Code>{`$env:EXAM_WORKER_COUNT = "3"
python app.py`}</Code>
            <h3>Detection settings</h3>
            <p>
              Edit these in <C>exam_monitor/detection/config.py</C>, then restart.
            </p>
            <Table
              head={['Setting', 'Default', 'What it changes']}
              rows={[
                [<C key="c">YOLO_MODEL_NAME</C>, 'yolo12s.pt', 'Which YOLO12 model is used'],
                [<C key="c">YOLO_CONFIDENCE_THRESHOLD</C>, '0.5', 'How sure the model must be. Raise it for fewer false detections.'],
                [<C key="c">USE_CUDA</C>, 'False', 'Runs YOLO on an NVIDIA graphics card. Needs the CUDA version of PyTorch.'],
                [<C key="c">ANOMALY_CONFIRMATION_SECONDS</C>, '4.0', 'How much behaviour is compared before an alert'],
                [<C key="c">ALERT_COOLDOWN_SECONDS</C>, '10', 'Quiet time before the same alert repeats'],
                [<C key="c">LOW_LIGHT_BRIGHTNESS_THRESHOLD</C>, '90', 'Frames darker than this, from 0 to 255, are brightened first'],
                [<C key="c">CALIBRATION_LOGGING</C>, 'False', 'Prints head, eye and mouth measurements to the console'],
              ]}
            />
          </>
        ),
      },
      {
        id: 'calibrate',
        title: 'Calibrate for a new room',
        body: (
          <>
            <p>The head and mouth limits depend on where cameras and students sit, so measure them again in each venue.</p>
            <Steps>
              <li>
                Set <C>CALIBRATION_LOGGING = True</C> in <C>config.py</C> and restart.
              </li>
              <li>With cameras in their final positions, record people reading and writing normally.</li>
              <li>Separately, record them turning their heads and talking quietly.</li>
              <li>
                Compare the <C>yaw</C>, <C>gaze_offset</C> and <C>mar</C> values in the console.
              </li>
              <li>Set each limit in the gap between normal and deliberate behaviour, leaving room above normal.</li>
              <li>Turn calibration logging off and restart.</li>
            </Steps>
            <Table
              head={['Measurement', 'Setting', 'Default']}
              rows={[
                [<C key="c">yaw</C>, <C key="s">HEAD_TURN_LEFT_THRESHOLD, HEAD_TURN_RIGHT_THRESHOLD</C>, '−22 and 22'],
                [<C key="c">gaze_offset</C>, <C key="s">GAZE_LEFT_THRESHOLD, GAZE_RIGHT_THRESHOLD</C>, '−0.15 and 0.15'],
                [<C key="c">mar</C>, <C key="s">MOUTH_MOVEMENT_THRESHOLD</C>, '0.16'],
              ]}
            />
            <p>
              The <Link to="/case-study">case study</Link> shows how the current limits were chosen.
            </p>
          </>
        ),
      },
    ],
  },
  {
    label: 'Under the hood',
    sections: [
      {
        id: 'architecture',
        title: 'Architecture',
        body: (
          <>
            <p>One main process runs the web server and reads the cameras. Detection runs in separate worker processes, so a slow or failed worker doesn't stop the video.</p>
            <Architecture />
            <ul>
              <li>Each camera always goes to the same worker, which remembers what every student was doing.</li>
              <li>If a worker is still busy, the new frame is dropped rather than queued, so results stay current.</li>
              <li>Each frame is stamped with its exam session, so evidence is filed correctly even if the exam stops during analysis.</li>
            </ul>
            <h3>Project layout</h3>
            <Code>{`app.py              starts the system
templates/          dashboard, camera and gallery pages
exam_monitor/
  cameras/          reads webcams and video files
  detection/        AI models, measurements and alert rules
  processing/       scheduler, workers and results
  exams/            sessions and saved evidence
  streaming/        live video
  web/              FastAPI app and routes`}</Code>
            <h3>How many cameras?</h3>
            <p>The calculated maximum is about nine, with two workers and one student in each view. It hasn't been tested with live cameras, and fuller rooms will support fewer.</p>
          </>
        ),
      },
      {
        id: 'api',
        title: 'API',
        body: (
          <>
            <p>
              While the system is running, you can try every route at <C>http://localhost:8800/api/docs</C>.
            </p>
            <Table
              head={['Request', 'What it does']}
              rows={[
                [<C key="c">GET /api/cameras</C>, 'Status of every camera and the current exam'],
                [<C key="c">{'GET /api/camera/{id}'}</C>, 'Status of one camera'],
                [<C key="c">{'POST /api/camera/{id}/label'}</C>, 'Rename a camera'],
                [<C key="c">{'POST /api/camera/{id}/playback'}</C>, 'Pause or resume any camera. Restart, seek or loop a recording.'],
                [<C key="c">POST /api/cameras/upload</C>, 'Add a recording'],
                [<C key="c">{'DELETE /api/camera/{id}'}</C>, 'Remove a recording and its uploaded file'],
                [<C key="c">{'GET /stream/{id}'}</C>, 'Live video, as an MJPEG stream'],
                [<C key="c">GET /api/detection/rules</C>, 'All items, and which ones are flagged'],
                [<C key="c">POST /api/detection/rules</C>, 'Choose which items are flagged'],
                [<C key="c">POST /api/exam/start</C>, 'Start a named exam session'],
                [<C key="c">POST /api/exam/stop</C>, 'Stop the current session'],
                [<C key="c">GET /api/exam/current</C>, 'The current session, if there is one'],
                [<C key="c">GET /api/exam/sessions</C>, 'Every recorded session, newest first'],
                [<C key="c">{'GET /api/exam/{session_id}/evidence'}</C>, 'Evidence from one session'],
                [<C key="c">GET /api/health</C>, 'Cameras found and workers running'],
              ]}
            />
            <p>These examples use PowerShell.</p>
            <h3>Start an exam</h3>
            <Code>{`Invoke-RestMethod http://localhost:8800/api/exam/start -Method Post \`
  -ContentType "application/json" -Body '{"course_name": "CS301 Midterm"}'`}</Code>
            <p>If a session is already running, this returns a 409 error.</p>
            <h3>Flag phones only</h3>
            <Code>{`Invoke-RestMethod http://localhost:8800/api/detection/rules -Method Post \`
  -ContentType "application/json" -Body '{"enabled_items": ["cell phone"]}'`}</Code>
            <h3>Jump to 90 seconds in a recording</h3>
            <Code>{`Invoke-RestMethod http://localhost:8800/api/camera/100/playback -Method Post \`
  -ContentType "application/json" -Body '{"action": "seek", "position_seconds": 90}'`}</Code>
            <p>Recordings are numbered from 100.</p>
          </>
        ),
      },
    ],
  },
  {
    label: 'Help',
    sections: [
      {
        id: 'troubleshooting',
        title: 'Troubleshooting',
        body: (
          <>
            <h3>PowerShell won't activate the environment</h3>
            <p>If it says running scripts is disabled, run this first. It only affects the current window.</p>
            <Code>Set-ExecutionPolicy -Scope Process RemoteSigned</Code>
            <h3>Installation stops at PyTorch</h3>
            <p>
              Install PyTorch separately with the selector at <a href="https://pytorch.org/get-started/locally/">pytorch.org</a>, then install the requirements again.
            </p>
            <h3>No cameras are found</h3>
            <p>Close other apps that use the webcam, then restart. The system only looks for cameras when it starts.</p>
            <h3>Nothing is ever flagged</h3>
            <p>
              Open <C>/api/health</C> and compare <C>workers_alive</C> with <C>worker_count</C>. If it's lower, a worker has stopped and the console will say why. Don't rely on the <C>status</C> field, which always says "healthy".
            </p>
            <h3>A camera says "Stale"</h3>
            <p>
              It hasn't been analysed for 30 seconds. Check for a stopped worker. If the computer can't keep up, raise <C>EXAM_PROCESS_INTERVAL</C>.
            </p>
            <h3>Alerts appear but no evidence is saved</h3>
            <p>Start an exam session first.</p>
          </>
        ),
      },
      {
        id: 'known-limits',
        title: 'Known limits',
        body: (
          <ul>
            <li>
              <b>There is no login.</b> Anyone on the same network can watch the cameras or stop an exam, so use an isolated network.
            </li>
            <li>
              <b>Live cameras need Windows.</b> They are opened through DirectShow, which other systems don't have.
            </li>
            <li>
              <b>Testing was small.</b> Results come from staged behaviour in one classroom.
            </li>
            <li>
              <b>Head turns are often missed.</b> Ten of 29 were not caught in the detailed review.
            </li>
            <li>
              <b>Distant students are only tracked.</b> If someone looks very small on camera, their face isn't analysed.
            </li>
            <li>
              <b>Numbers can change.</b> A student who leaves and comes back may get a new one.
            </li>
            <li>
              <b>There are no automated tests.</b> Check changes with a recorded video.
            </li>
          </ul>
        ),
      },
    ],
  },
]
