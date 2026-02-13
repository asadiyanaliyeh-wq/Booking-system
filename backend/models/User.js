const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'نام الزامی است'],
      trim: true,
      minlength: [2, 'نام باید حداقل ۲ کاراکتر باشد'],
    },
    email: {
      type: String,
      required: [true, 'ایمیل الزامی است'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'فرمت ایمیل نامعتبر است'],
    },
    password: {
      type: String,
      required: [true, 'رمز عبور الزامی است'],
      minlength: [6, 'رمز عبور باید حداقل ۶ کاراکتر باشد'],
      select: false,
    },
    role: {
      type: String,
      enum: ['user', 'admin'],
      default: 'user',
    },

    
    phone: {
      type: String,
      trim: true,
      sparse: true, 
      match: [/^09[0-9]{9}$/, 'شماره موبایل باید با 09 شروع شود و ۱۱ رقم باشد'],
    },
    address: {
      type: String,
      trim: true,
      maxlength: [300, 'آدرس حداکثر ۳۰۰ کاراکتر می‌تواند باشد'],
    },


  },
  { timestamps: true }
);


userSchema.pre('save', async function () {
  if (!this.isModified('password')) {
    return;
  }

  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
  } catch (error) {
    throw error;
  }
});

userSchema.methods.comparePassword = async function (candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model('User', userSchema);