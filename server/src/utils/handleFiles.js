const { S3Client, PutObjectCommand, GetObjectCommand } = require('@aws-sdk/client-s3');
const { getSignedUrl } = require('@aws-sdk/s3-request-presigner');
const {
  AWS_BUCKET_REGION,
  AWS_PUBLIC_S3_KEY,
  AWS_SECRET_S3_KEY,
  AWS_BUCKET_NAME
} = require('../storage/config.js');
const base64Convert = require('../helper/configData.js');
const fileModel = require('../models/resource/fileModel.js');

const client = new S3Client({
  region: AWS_BUCKET_REGION,
  credentials: {
    accessKeyId: AWS_PUBLIC_S3_KEY,
    secretAccessKey: AWS_SECRET_S3_KEY
  }
});

const createFiles = async (files, type, id) => {
  let nameType;
  let filterKey;

  if (type == 1) {
    nameType = 'requirement';
    filterKey = 'requirementId';
  } else if (type == 2) {
    nameType = 'match';
    filterKey = 'matchStatusDateId';
  } else if (type == 3) {
    nameType = 'artist';
    filterKey = 'artistId';
  } else if (type == 4) {
    nameType = 'report';
    filterKey = 'reportId';
  } else if (type == 5) {
    nameType = 'transaction';
    filterKey = 'transactionId';
  }

  const existingFiles = files.filter((file) => file.id);
  const newFiles = files.filter((file) => !file.id);

  const currentFiles = await fileModel.findAll({
    where: { [filterKey]: id },
    attributes: ['id', 'name']
  });

  const existingFileIds = existingFiles.map((file) => file.id);
  const filesToDelete = currentFiles.filter((file) => !existingFileIds.includes(file.id));

  // Eliminar archivos obsoletos
  await fileModel.destroy({
    where: {
      id: filesToDelete.map((file) => file.id)
    }
  });

  await Promise.all(
    newFiles.map(async (file) => {
      const fileUrl = await uploadFileToS3(file, nameType, file.name);

      let fileNameWithoutExtension;
      if (file.name.includes('.')) {
        fileNameWithoutExtension = file.name.split('.').slice(0, -1).join('.');
      } else {
        fileNameWithoutExtension = file.name;
      }

      const fileData = {
        name: fileNameWithoutExtension,
        data: fileUrl,
        format: file.format,
        size: file.size,
        [filterKey]: id
      };

      await fileModel.create(fileData);
    })
  );
};

const ReadFiles = async (files) => {
  try {
    const filesToSend = [];
    await Promise.all(
      files.map(async (file) => {
        if (file) {
          const key = file.data.split('amazonaws.com/')[1];
          filesToSend.push({
            name: file.name,
            data: file.data,
            format: file.format,
            size: file.size,
            publicUrl: await readFileInS3(key),
            id: file.id
          });
        }
      })
    );
    return filesToSend;
  } catch (error) {
    console.error('Error reading files from S3:', error);
    throw error;
  }
};

const createImage = async (image, folder) => {
  let uploadedFile;
  if (!image.url) {
    if (!image[0]?.url) {
      uploadedFile = await uploadFileToS3(image, folder, image.name);
    }
  }
  const resourceFileProject = {
    data: uploadedFile || image[0].url,
    name: image.name || image[0].name,
    format: image.format || image[0].format,
    size: image.size || image[0].size,
    id: 1
  };

  return JSON.stringify(resourceFileProject);
};

const readImage = async (imageProperty) => {
  if (imageProperty) {
    const parsedImage = JSON.parse(imageProperty);
    const key = parsedImage.url.split('amazonaws.com/')[1];
    parsedImage.publicUrl = await readFileInS3(key);
    return parsedImage;
  }
  return null;
};

const readFileInS3 = async (key) => {
  key = key.replace(/"/g, '');
  const downloadParams = {
    Bucket: AWS_BUCKET_NAME,
    Key: key,
    Expires: 86400
  };
  try {
    const url = await getSignedUrl(client, new GetObjectCommand(downloadParams));
    return url;
  } catch (error) {
    console.error('Error al descargar archivo desde S3:', error);
    throw error;
  }
};

async function uploadFileToS3(file, folder, title) {
  if (typeof file === 'object') {
    const { buffer, type } = base64Convert(file);
    const key = `${folder}/${title}.${type.split('/')[1]}`;
    const uploadParams = {
      Bucket: AWS_BUCKET_NAME,
      Key: key,
      Body: buffer
    };
    const command = new PutObjectCommand(uploadParams);
    await client.send(command);

    const baseUrl = `https://${AWS_BUCKET_NAME}.s3.${AWS_BUCKET_REGION}.amazonaws.com`;
    const fileUrl = `${baseUrl}/${key}`;
    return fileUrl;
  } else {
    return file;
  }
}

module.exports = { createFiles, ReadFiles, createImage, readImage };
