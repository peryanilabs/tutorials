const params=new URLSearchParams(location.search);
const course=params.get('course')||'MTH202',assignment=params.get('assignment')||'1',topic=params.get('topic')||'variance';
const titles={
 variance:['Understanding Variance','A guided sample page for learning the idea of variance and how to approach a related assignment question.'],
 'standard-deviation':['Understanding Standard Deviation','A sample guide to the relationship between variance and standard deviation.'],
 mean:['Mean and Deviations','A sample guide to calculating the mean and understanding deviations.'],
 probability:['Introduction to Probability','A sample guide to basic probability concepts.'],
 overview:['Assignment Overview','A placeholder overview page for this sample course assignment.']
};
const courseNames={MTH202:'Statistics and Probability',CS401:'Computer Architecture'};
const data=titles[topic]||titles.variance;
document.title=data[0]+' | Peryani Labs';
document.getElementById('detailTitle').textContent=data[0];
document.getElementById('detailSubtitle').textContent=data[1];
document.getElementById('detailCourseLabel').textContent=course;
document.getElementById('sideCourse').textContent=course;
document.getElementById('crumbCourse').textContent=course;
document.getElementById('crumbAssignment').textContent='Assignment '+assignment;
document.getElementById('detailAssignmentLabel').textContent='ASSIGNMENT '+assignment;
document.querySelector('.sidebar-course small').textContent=courseNames[course]||'Sample course';
document.getElementById('year').textContent=new Date().getFullYear();
const toggle=document.getElementById('menuToggle'),nav=document.getElementById('mainNav');
toggle?.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});
