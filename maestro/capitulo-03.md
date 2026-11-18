# Capítulo 3: El Isomorfismo de Mellin-Fourier y la Representación Espectral Logarítmica

## 3.1 Transformación Integrativa de Mellin e Isometría en la Línea Crítica

Sea $\mathcal{H} = L^2(\mathbb{R}_+, dx)$ el espacio de Hilbert intrínseco sobre la semirrecta con la medida de Lebesgue. Para cualquier función de prueba $f \in C_c^\infty(\mathbb{R}_+)$, la transformada integral de Mellin $\mathcal{M}f$ se define formalmente mediante la expresión analítica
$$(\mathcal{M}f)(s) = \int_0^\infty x^{s-1} f(x) \, dx, \quad s = \sigma + i E \in \mathbb{C}.$$

Restringiendo la variable compleja a la línea crítica $\operatorname{Re}(s) = \frac{1}{2}$, parametrizada algebraicamente por $s = \frac{1}{2} + i E$ con $E \in \mathbb{R}$, introducimos el operador integral de Mellin-Fourier $\mathcal{M}_{1/2}: L^2(\mathbb{R}_+, dx) \to L^2\left(\mathbb{R}, \frac{dE}{2\pi}\right)$ definido mediante el límite en norma
$$(\mathcal{M}_{1/2} f)(E) = \int_0^\infty x^{-\frac{1}{2} + i E} f(x) \, dx.$$

---

### Teorema 3.1 (Isomorfismo Unitario y Diagonalización Espectral)
El operador $\mathcal{M}_{1/2}: L^2(\mathbb{R}_+, dx) \to L^2\left(\mathbb{R}, \frac{dE}{2\pi}\right)$ es un isomorfismo unitario de espacios de Hilbert. Además, transforma la clausura autoadjunta del operador de dilatación $H = \overline{H_0}$, con $H_0 = -i\left(x\frac{d}{dx} + \frac{1}{2}\right)$, en el operador de multiplicación por la variable espectral $E$:
$$(\mathcal{M}_{1/2} H f)(E) = E \cdot (\mathcal{M}_{1/2} f)(E), \quad \forall f \in \mathcal{D}(H).$$

#### Demostración
Consideremos la transformación dromodrómica $x = e^t$, con $dx = e^t dt$ para $t \in \mathbb{R}$. Definimos el operador de cambio de variable $U: L^2(\mathbb{R}_+, dx) \to L^2(\mathbb{R}, dt)$ por $(Uf)(t) = e^{t/2} f(e^t)$. Evaluando la norma en $L^2(\mathbb{R}, dt)$:
$$\|Uf\|_{L^2(\mathbb{R})}^2 = \int_{-\infty}^\infty |e^{t/2} f(e^t)|^2 \, dt = \int_{-\infty}^\infty |f(e^t)|^2 e^t \, dt = \int_0^\infty |f(x)|^2 \, dx = \|f\|_{\mathcal{H}}^2.$$
Por lo tanto, $U$ es una isometría unitaria. 

Sea $\mathcal{F}: L^2(\mathbb{R}, dt) \to L^2\left(\mathbb{R}, \frac{dE}{2\pi}\right)$ la transformada de Fourier estándar definida por $(\mathcal{F}g)(E) = \int_{-\infty}^\infty e^{i E t} g(t) \, dt$. Aplicando la composición $\mathcal{F} \circ U$ sobre $f \in C_c^\infty(\mathbb{R}_+)$:
$$(\mathcal{F}(Uf))(E) = \int_{-\infty}^\infty e^{i E t} e^{t/2} f(e^t) \, dt = \int_0^\infty x^{i E - 1/2} f(x) \, dx = (\mathcal{M}_{1/2} f)(E).$$
Por el Teorema de Plancherel, $\mathcal{F}$ es un isomorfismo unitario; en consecuencia, la composición $\mathcal{M}_{1/2} = \mathcal{F} \circ U$ constituye una isometría unitaria suprayectiva, demostrando el isomorfismo entre $L^2(\mathbb{R}_+, dx)$ y $L^2\left(\mathbb{R}, \frac{dE}{2\pi}\right)$.

Para verificar la diagonalización operacional, sea $f \in C_c^\infty(\mathbb{R}_+)$. Aplicando el operador $H_0$:
$$\mathcal{M}_{1/2}(H_0 f)(E) = \int_0^\infty x^{-\frac{1}{2} + i E} \left( -i x f'(x) - \frac{i}{2} f(x) \right) dx.$$
Efectuando integración por partes sobre el término conteniendo la derivada $f'(x)$:
$$-i \int_0^\infty x^{\frac{1}{2} + i E} f'(x) \, dx = -i \left[ x^{\frac{1}{2} + i E} f(x) \right]_0^\infty + i \int_0^\infty \left( \frac{1}{2} + i E \right) x^{-\frac{1}{2} + i E} f(x) \, dx.$$
Dado que $\operatorname{sop}(f) \subset (0, \infty)$ es un conjunto compacto, los términos de frontera se anulan estrictamente. Por ende:
$$\mathcal{M}_{1/2}(H_0 f)(E) = i \left( \frac{1}{2} + i E \right) (\mathcal{M}_{1/2} f)(E) - \frac{i}{2} (\mathcal{M}_{1/2} f)(E) = E \cdot (\mathcal{M}_{1/2} f)(E).$$
Dado que $C_c^\infty(\mathbb{R}_+)$ es un núcleo esencial para $H$, la equivalencia unitaria $H = \mathcal{M}_{1/2}^* M_E \mathcal{M}_{1/2}$ se sostiene en todo el dominio $\mathcal{D}(H)$, donde $M_E$ es el operador autoadjunto de multiplicación por $E$. Esto concluye la demostración del Teorema 3.1.

---

## 3.2 Caracterización del Espectro Continuo y Rigidez de Autofunciones

### Teorema 3.2 (Ausencia de Valores Propios y Estructura Espectral Pura)
El operador autoadjunto $H$ no posee autovalores discretos ni aislados ($\sigma_p(H) = \emptyset$). Toda autofunción generalizada $\psi_\lambda$ que satisface la ecuación diferencial distribucional $H \psi_\lambda = \lambda \psi_\lambda$ para $\lambda \in \mathbb{C}$ adopta la representación cerrada $\psi_\lambda(x) = C x^{i \lambda - 1/2}$. Dicha distribución pertenece al espacio de Hilbert $\mathcal{H} = L^2(\mathbb{R}_+, dx)$ si y solo si $C = 0$.

#### Demostración
La ecuación diferencial de autovalores $H \psi_\lambda = \lambda \psi_\lambda$ en el espacio de distribuciones $\mathcal{D}'(\mathbb{R}_+)$ se reduce a:
$$-i x \psi_\lambda'(x) - \frac{i}{2} \psi_\lambda(x) = \lambda \psi_\lambda(x) \iff x \psi_\lambda'(x) = \left( i \lambda - \frac{1}{2} \right) \psi_\lambda(x).$$
La solución general de esta ecuación diferencial ordinaria de primer orden sobre $(0, \infty)$ está dada por la familia uniparamétrica
$$\psi_\lambda(x) = C x^{i \lambda - 1/2}, \quad C \in \mathbb{C}.$$

Descomponiendo el valor propio complejo en sus partes real e imaginaria, $\lambda = \lambda_R + i \lambda_I$ con $\lambda_R, \lambda_I \in \mathbb{R}$, calculamos el módulo al cuadrado de la solución:
$$|\psi_\lambda(x)|^2 = |C|^2 \cdot \left| x^{i \lambda_R - \lambda_I - 1/2} \right|^2 = |C|^2 x^{-2 \lambda_I - 1}.$$
Evaluamos la integrabilidad al cuadrado sobre el intervalo $(0, \infty)$:
$$\|\psi_\lambda\|_{\mathcal{H}}^2 = |C|^2 \int_0^\infty x^{-2 \lambda_I - 1} \, dx.$$
Analizamos la convergencia de la integral impropia subdividiendo el dominio en $(0, 1]$ y $[1, \infty)$:
1. Si $-2 \lambda_I - 1 \ge -1$ (lo cual equivale a $\lambda_I \le 0$), la integral $\int_1^\infty x^{-2 \lambda_I - 1} \, dx$ diverge de forma absoluta en $+\infty$.
2. Si $-2 \lambda_I - 1 \le -1$ (lo cual equivale a $\lambda_I \ge 0$), la integral $\int_0^1 x^{-2 \lambda_I - 1} \, dx$ diverge de forma absoluta en el origen $0^+$.

Dado que las condiciones de divergencia cubren la totalidad de $\mathbb{R}$, se deduce que $\|\psi_\lambda\|_{\mathcal{H}} < \infty$ únicamente si $C = 0$. En consecuencia, el subespacio propio asociado a cualquier $\lambda \in \mathbb{C}$ es trivial, $\ker(H - \lambda I) = \{0\}$, lo que demuestra de forma rigurosa la ausencia total de espectro puntual ($\sigma_p(H) = \emptyset$) y la pureza del espectro absolutamente continuo $\sigma(H) = \sigma_{ac}(H) = \mathbb{R}$. Esto concluye la demostración del Teorema 3.2. ◼