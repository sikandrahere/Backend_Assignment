import mongodb from '../../utils/mongodbClient.js';
import data from '../../data/data.json' assert { type: 'json' };

async function main() {
  for (const product of data.products) {
    await mongodb.product.create({
      data: {
        title: product.title,
        description: product.description,
        category: product.category,
        price: product.price,
        discountPercentage: product.discountPercentage,
        rating: product.rating,
        stock: product.stock,
        tags: Array.isArray(product.tags) ? product.tags : [],
        brand: product.brand ?? 'Generic',
        sku: product.sku,
        weight: product.weight,
        dimensions: {
          width: product.dimensions?.width ?? 0,
          height: product.dimensions?.height ?? 0,
          depth: product.dimensions?.depth ?? 0,
        },
        warrantyInformation: product.warrantyInformation,
        shippingInformation: product.shippingInformation,
        availabilityStatus: product.availabilityStatus,
        reviews: Array.isArray(product.reviews)
          ? product.reviews.map((r) => ({
              rating: r.rating,
              comment: r.comment,
              date: r.date,
              reviewerName: r.reviewerName,
              reviewerEmail: r.reviewerEmail,
            }))
          : [],
        returnPolicy: product.returnPolicy,
        minimumOrderQuantity: product.minimumOrderQuantity,
        meta: {
          createdAt: product.meta?.createdAt ?? new Date().toISOString(),
          updatedAt: product.meta?.updatedAt ?? new Date().toISOString(),
          barcode: product.meta?.barcode ?? '',
          qrCode: product.meta?.qrCode ?? '',
        },
        images: Array.isArray(product.images) ? product.images : [],
        thumbnail: product.thumbnail,
      },
    });
  }
}

main()
  .catch((e) => {
    console.error(' MongoDB Seeding Error:', e);
  })
  .finally(() => {
    mongodb.$disconnect();
  });