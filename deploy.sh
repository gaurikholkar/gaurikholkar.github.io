WEBSITE_GIT_PATH=/Users/apple/Documents/GitHub/personal-website/
WEBSITE_DIST=${WEBSITE_GIT_PATH}/dist/
WEBSITE_KEY_PATH=/Users/apple/Downloads/personal-website_key.pem
WEBSITE_IP=172.179.68.12

pushd $WEBSITE_GIT_PATH

# create the build, it will be generated in disc folder
npm run build

# push it to server
rsync -vv -a --delete \
    --rsync-path 'sudo -u www-data rsync' \
    -e "ssh -i ${WEBSITE_KEY_PATH}" \
    ${WEBSITE_DIST} \
    azureuser@${WEBSITE_IP}:/var/www/gauri-k.com/html/
popd
