import data from '../../data/data.json' assert { type: 'json' };
import mysql from '../../utils/mysqlClient.js';

async function main() {
  for (const product of data.products) {
    await mysql.product.create({
      data: {
        title: product.title,
        description: product.description,
        category: product.category,
        price: product.price,
        discountPercentage: product.discountPercentage,
        rating: product.rating,
        stock: product.stock,
        brand: product.brand,
        sku: product.sku,
        weight: product.weight,
        warrantyInformation: product.warrantyInformation,
        shippingInformation: product.shippingInformation,
        availabilityStatus: product.availabilityStatus,
        returnPolicy: product.returnPolicy,
        minimumOrderQuantity: product.minimumOrderQuantity,
        thumbnail: product.thumbnail,

        dimensions: {
          create: {
            width: product.dimensions?.width || 0,
            height: product.dimensions?.height || 0,
            depth: product.dimensions?.depth || 0,
          },
        },

        meta: {
          create: {
            createdAt: new Date(product.meta?.createdAt || Date.now()),
            updatedAt: new Date(product.meta?.updatedAt || Date.now()),
            barcode: product.meta?.barcode || '',
            qrCode: product.meta?.qrCode || '',
          },
        },

        reviews: {
          create: product.reviews?.map((r) => ({
            rating: r.rating,
            comment: r.comment,
            date: new Date(r.date),
            reviewerName: r.reviewerName,
            reviewerEmail: r.reviewerEmail,
          })) || [],
        },

        tags: {
          connectOrCreate: product.tags?.map((tag) => ({
            where: { name: tag },
            create: { name: tag },
          })) || [],
        },

        images: {
          create: product.images?.map((url) => ({
            url,
          })) || [],
        },
      },
    });
  }
}

main()
  .catch((e) => {
    console.error('Seeding error:', e);
  })
  .finally(() => {
    mysql.$disconnect();
  });