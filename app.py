from flask import Flask, render_template, request, jsonify
from flask_cors import CORS
import base64
import json
from io import BytesIO
from PIL import Image
import os
import subprocess
import shutil
import yaml
import pandas as pd

from werkzeug.utils import secure_filename
aws_cmd_if_mdb = "aws s3 cp s3://SAM-demo/models/ ./artifacts/ --recursive"

os.system(aws_cmd_if_mdb)

from pathlib import Path
cwd = Path(__file__).parent

from src.GSA.my_demo_2 import *


# WSGI Application
# Defining upload folder path
UPLOAD_FOLDER = os.path.join('static', 'images')
# # Define allowed files
ALLOWED_EXTENSIONS = {'txt', 'pdf', 'png', 'jpg', 'jpeg', 'gif'}
 
# Provide template folder name

app = Flask(__name__)
CORS(app)
app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER



@app.route('/')
def index():
    return render_template('sam.html')



@app.route('/inference', methods=['POST'])

def inference():
    if not os.listdir(os.path.join('static/images','uploads')):
        print("Directory is empty.")
    else:
        print("Directory is not empty.")
        for f in os.listdir(os.path.join('static/images','uploads')):
            os.remove(os.path.join('static/images','uploads', f))
    
    uploaded_img = request.files['input-image']
    # img_filename = secure_filename(uploaded_img.filename)
    img_filename = uploaded_img.filename
    temp_path = os.path.join('static/images','uploads')
    path = os.path.join(temp_path,img_filename)
    uploaded_img.save(path)
    
    # uploaded_img.save(os.path.join(app.config['UPLOAD_FOLDER'], img_filename))
    # path= os.path.join(app.config['UPLOAD_FOLDER'], img_filename)   
    
    input_voice1 = request.files['myfile']
    v1_filename = input_voice1.filename
    temp_path = os.path.join('static/images','uploads')
    path1 = os.path.join(temp_path,v1_filename)
    input_voice1.save(path1)
    
    
    input_voice2 = request.files['myfile2']
    v2_filename = input_voice2.filename
    temp_path = os.path.join('static/images','uploads')
    path2= os.path.join(temp_path,v2_filename)
    input_voice2.save(path2)
    
    res_demo, v1, v2=get_res(path,path1,path2)
    # res_demo='static/images/outputs/grounded_sam_inpainting_output.jpg'
    print(res_demo)
    return jsonify({'in_url':path, 'out_url':res_demo, 'out_v1':v1, 'out_v2':v2})
 #     #input_images gif conversion
#     subprocess.run(["python", "gif_converter_input_images.py"])
    
#     if data:
#         print(f'The selected model is {data}')
#         output_msg = f'The selected model is {data}-best.th'
#         temp_path = os.path.join('./static/commit_wise',data)
#         path_to_model = os.path.join(temp_path,'best.pth')
#         subprocess.run(["python", "tools/detect.py",f"--load_from={path_to_model}"])
#     else:
#         subprocess.run(["python", "tools/detect.py"])
    
#     # output gif conversion
#     subprocess.run(["python", "gif_converter_vis.py"])
   
#    # Remove input_images and vis images
#     dir = ['static/input_images','static/vis']
#     for direc in dir:
#         if os.path.exists(direc):
#             shutil.rmtree(direc, ignore_errors=True)
#         os.mkdir(direc)
   
   
#     #save output image
#     temp_out_path = os.path.join('static','gif')
#     output_gif_path = os.path.join(temp_out_path,'output.gif')
#     input_gif_path = os.path.join(temp_out_path,'input.gif')
#     return jsonify({'out_url':output_gif_path, 'in_url':input_gif_path,'out_msg':output_msg})

# def get_commits():
#     root='./static/commit_wise/'
#     dirlist = [ item for item in os.listdir(root) if os.path.isdir(os.path.join(root, item)) ]
#     return dirlist

# def commit_wise_report():
#     all_commits = get_commits()
#     req_list=[]
#     root='./static/commit_wise/'
#     for commit in all_commits:
#         temp=[commit]
#         path = os.path.join(root,commit)
#         with open(os.path.join(path,'params.yaml')) as f:
#             params = yaml.safe_load(f)
#         temp.append(params['training']['lr'])
#         temp.append(params['training']['epochs'])
#         temp.append(params['training']['batch_size'])
#         temp.append(params['training']['lr_update_by_epoch'])
#         temp.append(params['training']['max_lanes'])
        
#         df = pd.read_csv(os.path.join(path,'scores.csv'))
#         temp.append(list(df['F1score'])[-1])
#         req_list.append(temp)
#     return req_list
        


if __name__ == '__main__':
    
    # if os.path.exists('static/commit_wise'):
    #     cmd_commitwise = "aws s3 cp s3://lane-detection/artifacts_commitwise/ static/commit_wise/ --recursive"
    #     os.system(cmd_commitwise)
    # else:
    #     os.mkdir('static/commit_wise')
    #     cmd_commitwise = "aws s3 cp s3://lane-detection/artifacts_commitwise/ static/commit_wise/ --recursive"
    #     os.system(cmd_commitwise)
    
    #Remove any dir if available and make new directory
    # dir = ['static/input_images','static/vis','static/gif']
    # for direc in dir:
    #     if os.path.exists(direc):
    #         shutil.rmtree(direc, ignore_errors=True)
    #     os.mkdir(direc)
    
    # app.run(host='0.0.0.0', port=8081, debug=False, threaded=True)
    app.run(host='0.0.0.0', port=8082, debug=False, threaded=True)