# Lab Server

Remote access and Python setup for the lab’s shared computing environment.

## Request access

Contact [Eungjoo Lee](mailto:eungjoolee@arizona.edu) for access. You will need your account name, the server address and your assigned working directory.

## Connect to the VPN

Open Cisco Secure Client, select the Engineering VPN (`vpn.arizona.edu/Engineering`) and sign in with your university credentials.

## Verify SSH access

Replace `username` and `server-address` with the details you received. Run the first command locally and the second on the server.

```sh
ssh username@server-address
ls -ld /data/username
```

If your assigned directory is missing, contact [Engineering IT](mailto:support@engr.arizona.edu).

## Open a workspace

Install the Remote – SSH extension in VS Code. Choose **Remote-SSH: Connect to Host** from the command palette and enter `username@server-address`.

In the remote window, open your project folder. For a new checkout, choose **Git: Clone**, paste the repository URL from GitHub and select your working directory on the server.

## Python environment

Follow the project’s environment instructions when available. For a standard virtual environment, run these commands in the project directory on the server.

```sh
python3 -m venv .venv
source .venv/bin/activate
```

In VS Code, choose **Python: Select Interpreter** and select `.venv/bin/python`. Add `.venv/` to the project’s `.gitignore` if it is missing.
