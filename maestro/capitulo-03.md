# Capítulo 3: El Potencial Espectral Perturbativo y la Auto-Adjunción de Friedrichs

## 3.1 El Potencial Logarítmico Métrico
Sobre el espacio de Hilbert $\mathcal{H} = L^2(\mathbb{R}, dt)$, sea $\tilde{H}_0$ el operador libre introducido en el Capítulo 2. Definimos el potencial multiplicativo real $V: \mathbb{R} \to \mathbb{R}$ asociado a la función de fase espectral de Riemann-Siegel mediante el operador de multiplicación:
$$(V h)(t) := v(t) h(t), \quad h \in \mathcal{D}(V),$$
donde la función escalar $v(t) \in C^\infty(\mathbb{R})$ se define para $|t| \ge t_0 > 0$ mediante la expresión asintótica:
$$v(t) = \operatorname{Im} \ln \Gamma\left(\frac{1}{4} + \frac{i t}{2}\right) - \frac{t}{2} \ln \left(\frac{|t|}{2\pi}\right) + \frac{t}{2} - \frac{\pi}{8},$$
y se extiende suavemente a $t \in (-t_0, t_0)$ preservando la simetría $v(-t) = v(t)$. El dominio del operador perturbado $H = \tilde{H}_0 + V$ se fija inicialmente como el subespacio denso $\mathcal{D}(H) = C_c^\infty(\mathbb{R}) \subset L^2(\mathbb{R}, dt)$.

---

## Teorema 3.1 (Simetría y Extensión Autoadjunta del Operador Espectral)
El operador perturbado $H = \tilde{H}_0 + V(t)$ con dominio $\mathcal{D}(H) = C_c^\infty(\mathbb{R})$ es denotadamente simétrico y acotado inferiormente en $L^2(\mathbb{R}, dt)$. En consecuencia, existe una única extensión autoadjunta de Friedrichs $H_F = \overline{H}_F$ con espectro real $\sigma(H_F) \subset \mathbb{R}$.

### Demostración
Sean $f, g \in C_c^\infty(\mathbb{R})$. Dado que $v(t)$ es una función continua a valores reales sobre $\mathbb{R}$, el operador de multiplicación $V$ satisface:
$$\langle V f, g \rangle_{L^2(\mathbb{R})} = \int_{-\infty}^\infty v(t) f(t) \overline{g(t)} \, dt = \int_{-\infty}^\infty f(t) \overline{v(t) g(t)} \, dt = \langle f, V g \rangle_{L^2(\mathbb{R})}.$$
Por el Teorema 2.2, $\tilde{H}_0$ es un operador diferencial simétrico en $C_c^\infty(\mathbb{R})$. Por linealidad del producto escalar, $H = \tilde{H}_0 + V$ satisface $\langle H f, g \rangle_{L^2(\mathbb{R})} = \langle f, H g \rangle_{L^2(\mathbb{R})}$ para todo $f, g \in C_c^\infty(\mathbb{R})$, estableciendo la simetría de $H$.

Dado que $v(t)$ es localmente acotada y satisface $v(t) \ge -C$ para alguna constante $C > 0$, la forma cuadrática $q_H(f) = \langle H f, f \rangle_{L^2(\mathbb{R})}$ cumple:
$$q_H(f) = \int_{-\infty}^\infty \left( e^{-2t} \left| \frac{df}{dt} - f \right|^2 + \frac{1}{4} e^{-2t} |f|^2 + v(t) |f|^2 \right) dt \ge -C \|f\|_{L^2(\mathbb{R})}^2.$$
Así, $H$ es semiacotado inferiormente. Por el Teorema de Extensión de Friedrichs, el cierre de la forma cuadrática define un único operador autoadjunto $H_F = H_F^*$ con $\mathcal{D}(H_F) \subset H^2(\mathbb{R}, dt)$ cuyo espectro es estrictamente real. ◼