# Lambda Cloud

GPU instances for experiments that require cloud compute.

## Before launch

Sign in to the [Lambda console](https://cloud.lambdalabs.com/login). Select an SSH key or register a new one. Keep the private key on your own machine.

## Launch an instance

Choose a GPU and region. To reuse a persistent filesystem, select the region where it was created and attach it at launch. Wait for the instance to reach the running state.

## Connect with SSH

On macOS or Linux, restrict the private key to your account. Replace the example path and address with your key file and the connection details shown in the console.

```sh
chmod 600 /path/to/key.pem
ssh -i /path/to/key.pem ubuntu@instance-address
```

Confirm the working directory and storage mount before starting a long run.

## Save and terminate

Copy checkpoints, logs and configuration files to persistent storage. Verify that the files are readable there before terminating the instance in the console.

Closing an SSH session leaves the instance running. Check the console for active instances and any retained storage.

[Lambda on-demand documentation](https://docs.lambda.com/public-cloud/on-demand/)
